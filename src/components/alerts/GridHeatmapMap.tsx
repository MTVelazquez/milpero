import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { INDEX_CONFIG, getHeatmapColor, getIndexLegend } from '@/config/indexConfig';

interface GridData {
  indice: string;
  rows: number;
  cols: number;
  nodata: null;
  values: (number | null)[][];
}

export interface GridStats {
  totalPixels: number;
  badPixels: number;
  pctAfectado: number;
  haAfectadas: number;
}

interface GridHeatmapMapProps {
  geojson: any;
  gridUrl: string;
  indice: string;
  height?: number;
  areaHectareas?: number;
  onStats?: (stats: GridStats) => void;
}

export function GridHeatmapMap({ geojson, gridUrl, indice, height = 250, areaHectareas, onStats }: GridHeatmapMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<L.Map | null>(null);
  const [grid, setGrid] = useState<GridData | null>(null);
  const [error, setError] = useState(false);

  const config = INDEX_CONFIG[indice] || INDEX_CONFIG.ndvi;

  // Fetch grid
  useEffect(() => {
    setGrid(null);
    setError(false);
    fetch(gridUrl)
      .then(r => r.json())
      .then((data: GridData) => setGrid(data))
      .catch(() => setError(true));
  }, [gridUrl]);

  // Calculate stats
  useEffect(() => {
    if (!grid || !onStats) return;
    const threshold = config.stressThreshold;
    const flat = grid.values.flat();
    const valid = flat.filter(v => v !== null) as number[];
    const bad = valid.filter(v => v < threshold);
    const totalPixels = valid.length;
    const badPixels = bad.length;
    const pctAfectado = totalPixels > 0 ? (badPixels / totalPixels) * 100 : 0;
    const haAfectadas = areaHectareas
      ? (pctAfectado / 100) * areaHectareas
      : (badPixels * 100) / 10000;
    onStats({ totalPixels, badPixels, pctAfectado: Math.round(pctAfectado * 10) / 10, haAfectadas: Math.round(haAfectadas * 100) / 100 });
  }, [grid, indice, areaHectareas, onStats]);

  // Render map + canvas overlay
  useEffect(() => {
    if (!mapRef.current || !geojson || !grid) return;

    if (mapInstance.current) {
      mapInstance.current.remove();
      mapInstance.current = null;
    }

    const map = L.map(mapRef.current, {
      zoomControl: false,
      scrollWheelZoom: false,
      doubleClickZoom: false,
      touchZoom: false,
      boxZoom: false,
      dragging: false,
      attributionControl: false,
    });

    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 19,
    }).addTo(map);

    const geoLayer = L.geoJSON(geojson, {
      style: { color: '#C4724E', weight: 2, fillOpacity: 0.05 },
    }).addTo(map);

    const bounds = geoLayer.getBounds();
    if (!bounds.isValid()) return;

    setTimeout(() => {
      map.invalidateSize();
      map.fitBounds(bounds, { padding: [15, 15], animate: false });
    }, 100);

    // Render canvas using centralized colormap
    const canvas = document.createElement('canvas');
    canvas.width = grid.cols;
    canvas.height = grid.rows;
    const ctx = canvas.getContext('2d')!;

    for (let r = 0; r < grid.rows; r++) {
      for (let c = 0; c < grid.cols; c++) {
        const val = grid.values[r]?.[c];
        const color = getHeatmapColor(indice, val ?? null);
        if (color) {
          ctx.fillStyle = color;
          ctx.fillRect(c, r, 1, 1);
        }
      }
    }

    const dataUrl = canvas.toDataURL();
    L.imageOverlay(dataUrl, bounds, { opacity: 0.6, interactive: false }).addTo(map);
    geoLayer.bringToFront();

    mapInstance.current = map;

    return () => {
      map.remove();
      mapInstance.current = null;
    };
  }, [geojson, grid, indice]);

  if (error) return null;

  const legend = getIndexLegend(indice);

  return (
    <div>
      <div
        ref={mapRef}
        className="w-full rounded-xl overflow-hidden"
        style={{ height }}
      />
      {/* Legend */}
      <div className="flex flex-wrap items-center gap-2 mt-2 px-1">
        {legend.map(item => (
          <div key={item.range} className="flex items-center gap-1">
            <span className="inline-block w-3 h-3 rounded-sm flex-shrink-0" style={{ backgroundColor: item.color }} />
            <span style={{ fontSize: 10, color: '#8a7e6b', whiteSpace: 'nowrap' }}>{item.range}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
