import { useEffect, useRef, useState, useMemo, forwardRef, useImperativeHandle } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { INDEX_CONFIG, getIndexRange, getIndexLegend, toScore } from '@/config/indexConfig';

interface NdviGrid {
  indice: string;
  rows: number;
  cols: number;
  values: (number | null)[][];
}

/** Pre-loaded pixel grid data for hover inspection */
export interface PixelGridData {
  rows: number;
  cols: number;
  values: (number | null)[][];
  bounds?: { north: number; south: number; east: number; west: number };
}

interface SatelliteOverlayMapProps {
  geojson?: any;
  overlayUrl?: string | null;
  /** Explicit bounds for the overlay image [[south, west], [north, east]] style */
  overlayBounds?: { north: number; south: number; east: number; west: number } | null;
  ndviGridUrl?: string | null;
  /** Pass pre-loaded grid data directly (preferred over ndviGridUrl) */
  pixelGrid?: PixelGridData | null;
  indice?: string;
  opacity?: number;
  height?: string;
  interactive?: boolean;
  showControls?: boolean;
  showLegend?: boolean;
  showAttribution?: boolean;
  showLabels?: boolean;
  className?: string;
}

export interface SatelliteOverlayMapHandle {
  zoomIn: () => void;
  zoomOut: () => void;
  resetView: () => void;
}

export const SatelliteOverlayMap = forwardRef<SatelliteOverlayMapHandle, SatelliteOverlayMapProps>(({
  geojson,
  overlayUrl,
  overlayBounds,
  ndviGridUrl,
  pixelGrid,
  indice = 'ndvi',
  opacity = 1,
  height = '450px',
  interactive = true,
  showControls = false,
  showLegend = false,
  showAttribution = true,
  showLabels = true,
  className,
}, ref) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<L.Map | null>(null);
  const geoLayerRef = useRef<L.GeoJSON | null>(null);
  const overlayRef = useRef<L.ImageOverlay | null>(null);
  const boundsRef = useRef<L.LatLngBounds | null>(null);
  const ndviGridRef = useRef<NdviGrid | null>(null);
  const legendControlRef = useRef<L.Control | null>(null);
  const popupRef = useRef<L.Popup | null>(null);
  const [mapReady, setMapReady] = useState(false);
  const mapReadyRef = useRef(false);
  const overlayUrlRef = useRef(overlayUrl);
  overlayUrlRef.current = overlayUrl;
  const overlayBoundsRef = useRef(overlayBounds);
  overlayBoundsRef.current = overlayBounds;
  const opacityRef = useRef(opacity);
  opacityRef.current = opacity;
  const indiceRef = useRef(indice);
  indiceRef.current = indice;

  // Stabilize geojson dependency by content (prevents map re-init on reference-only changes)
  const geojsonKey = useMemo(() => geojson ? JSON.stringify(geojson) : '', [geojson]);

  useImperativeHandle(ref, () => ({
    zoomIn: () => mapInstance.current?.zoomIn(),
    zoomOut: () => mapInstance.current?.zoomOut(),
    resetView: () => {
      if (boundsRef.current && mapInstance.current) {
        mapInstance.current.fitBounds(boundsRef.current, { padding: [20, 20] });
      }
    },
  }));

  // ─── Load pixel grid data (from prop or URL) ──────────────────────
  useEffect(() => {
    // Prefer pre-loaded pixelGrid data
    if (pixelGrid) {
      ndviGridRef.current = {
        indice,
        rows: pixelGrid.rows,
        cols: pixelGrid.cols,
        values: pixelGrid.values,
      };
      return;
    }

    ndviGridRef.current = null;
    if (!ndviGridUrl) return;

    fetch(ndviGridUrl)
      .then(res => res.json())
      .then((grid: NdviGrid) => {
        ndviGridRef.current = grid;
      })
      .catch(() => {
        ndviGridRef.current = null;
      });
  }, [ndviGridUrl, pixelGrid, indice]);

  // ─── Helper: compute effective overlay bounds ───────────────────────
  const getEffectiveOverlayBounds = (ob: typeof overlayBounds): L.LatLngBounds | null => {
    if (ob) {
      return L.latLngBounds([ob.south, ob.west], [ob.north, ob.east]);
    }
    return boundsRef.current;
  };

  // ─── Apply or remove overlay ────────────────────────────────────────
  const applyOverlay = (map: L.Map, bounds: L.LatLngBounds, url: string | null | undefined, op: number) => {
    if (overlayRef.current) {
      try { map.removeLayer(overlayRef.current); } catch { /* map may have been destroyed */ }
      overlayRef.current = null;
    }

    if (!url) return;

    console.log(`[SG:overlay] applyOverlay: url.len=${url.length}, opacity=${op}, bounds=[[${bounds.getSouth()},${bounds.getWest()}],[${bounds.getNorth()},${bounds.getEast()}]]`);

    try {
      const imgOverlay = L.imageOverlay(url, bounds, {
        opacity: op,
        interactive: false,
      }).addTo(map);

      // Use pixelated rendering so the low-res grid (e.g. 30×30) shows
      // crisp cell boundaries instead of blurry bilinear interpolation
      const imgEl = (imgOverlay as any)._image as HTMLImageElement | undefined;
      if (imgEl) {
        imgEl.style.imageRendering = 'pixelated';
      }

      if (geoLayerRef.current) {
        geoLayerRef.current.bringToFront();
      }

      overlayRef.current = imgOverlay;
    } catch (e) {
      console.error('[SG:overlay] applyOverlay error:', e);
    }
  };

  // ─── Initialize map ─────────────────────────────────────────────────
  useEffect(() => {
    if (!mapRef.current) return;
    setMapReady(false);
    mapReadyRef.current = false;

    if (mapInstance.current) {
      mapInstance.current.remove();
      mapInstance.current = null;
    }

    const map = L.map(mapRef.current, {
      center: [23.6, -102.5],
      zoom: 5,
      zoomControl: false,
      scrollWheelZoom: false,
      doubleClickZoom: false,
      touchZoom: false,
      boxZoom: false,
      dragging: interactive,
      attributionControl: false,
      fadeAnimation: false,
    });

    const baseLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 19,
      opacity: 1,
    }).addTo(map);

    if (showLabels) {
      L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}', {
        maxZoom: 19,
      }).addTo(map);
    }

    // Reveal map only after tiles start loading and bounds are set
    const reveal = () => {
      if (!mapReadyRef.current) {
        mapReadyRef.current = true;
        setMapReady(true);

        // Apply overlay if URL is already available at reveal time
        if (overlayUrlRef.current && boundsRef.current) {
          const ob = overlayBoundsRef.current;
          const effectiveBounds = ob
            ? L.latLngBounds([ob.south, ob.west], [ob.north, ob.east])
            : boundsRef.current;
          console.log('[SG:overlay] reveal: applying overlay');
          applyOverlay(map, effectiveBounds, overlayUrlRef.current, opacityRef.current);
        }
      }
    };

    if (geojson) {
      try {
        const geoLayer = L.geoJSON(geojson, {
          style: {
            color: '#C4724E',
            weight: 3,
            fillColor: '#C4724E',
            fillOpacity: 0.15,
            className: 'cursor-crosshair',
          },
        }).addTo(map);
        geoLayerRef.current = geoLayer;
        const bounds = geoLayer.getBounds();
        boundsRef.current = bounds;
        if (bounds.isValid()) {
          map.invalidateSize();
          map.fitBounds(bounds, { padding: [20, 20], animate: false });

          if (overlayUrlRef.current) {
            const ob = overlayBoundsRef.current;
            const effectiveBounds = ob
              ? L.latLngBounds([ob.south, ob.west], [ob.north, ob.east])
              : bounds;
            console.log('[SG:overlay] init: applying overlay inline');
            applyOverlay(map, effectiveBounds, overlayUrlRef.current, opacityRef.current);
          }
        }
      } catch (e) {
        console.warn('Error fitting GeoJSON bounds:', e);
      }
    }

    // Reveal after first tiles load, or after a short fallback
    baseLayer.once('load', reveal);
    setTimeout(reveal, 400);

    // ─── Hover handler — snap to pixel center, show value ─────
    if (interactive) {
      let lastRow = -1;
      let lastCol = -1;

      map.on('mousemove', (e: L.LeafletMouseEvent) => {
        const bounds = boundsRef.current;
        const grid = ndviGridRef.current;
        if (!bounds || !grid || !bounds.contains(e.latlng)) {
          if (popupRef.current) {
            map.closePopup(popupRef.current);
            popupRef.current = null;
            lastRow = -1;
            lastCol = -1;
          }
          return;
        }

        const col = Math.floor(
          ((e.latlng.lng - bounds.getWest()) / (bounds.getEast() - bounds.getWest())) * grid.cols
        );
        const row = Math.floor(
          ((bounds.getNorth() - e.latlng.lat) / (bounds.getNorth() - bounds.getSouth())) * grid.rows
        );

        if (row < 0 || row >= grid.rows || col < 0 || col >= grid.cols) return;

        if (row === lastRow && col === lastCol) return;
        lastRow = row;
        lastCol = col;

        const value = grid.values[row]?.[col];
        if (value === null || value === undefined) {
          if (popupRef.current) {
            map.closePopup(popupRef.current);
            popupRef.current = null;
          }
          return;
        }

        const currentIndice = indiceRef.current;
        const range = getIndexRange(currentIndice, value);
        const statusLabel = range?.label || '—';
        const statusColor = range?.color || '#888';

        const pixelWidth = (bounds.getEast() - bounds.getWest()) / grid.cols;
        const pixelHeight = (bounds.getNorth() - bounds.getSouth()) / grid.rows;
        const centerLng = bounds.getWest() + (col + 0.5) * pixelWidth;
        const centerLat = bounds.getNorth() - (row + 0.5) * pixelHeight;

        if (popupRef.current) {
          map.closePopup(popupRef.current);
        }

        const score = toScore(currentIndice, value) ?? 0;
        const popup = L.popup({
          className: 'smartgrow-popup',
          closeButton: false,
          offset: [0, -5],
          autoPan: false,
        })
          .setLatLng([centerLat, centerLng])
          .setContent(`
            <div style="
              text-align: center;
              padding: 12px 20px;
              min-width: 130px;
            ">
              <div style="
                font-family: 'Playfair Display', Georgia, serif;
                font-size: 32px;
                font-weight: 700;
                color: #2d3a2d;
                line-height: 1.1;
              ">${score}<span style="font-size:16px;color:#8a7e6b;font-weight:500">/100</span></div>
              <div style="
                display: inline-block;
                margin-top: 6px;
                padding: 3px 10px;
                border-radius: 20px;
                font-size: 12px;
                font-weight: 600;
                color: ${statusColor};
                background: ${statusColor}15;
              ">${statusLabel}</div>
              <div style="
                font-size: 10px;
                color: #8a7e6b;
                margin-top: 4px;
              ">${currentIndice.toUpperCase()}: ${value.toFixed(2)}</div>
            </div>
          `)
          .openOn(map);

        popupRef.current = popup;
      });

      map.on('mouseout', () => {
        if (popupRef.current) {
          map.closePopup(popupRef.current);
          popupRef.current = null;
        }
        lastRow = -1;
        lastCol = -1;
      });
    }

    mapInstance.current = map;

    // Watch container resizes and re-center the map (skip initial fire)
    const container = mapRef.current;
    let resizeTimer: ReturnType<typeof setTimeout> | null = null;
    let resizeSkipFirst = true;
    const ro = new ResizeObserver(() => {
      if (resizeSkipFirst) { resizeSkipFirst = false; return; }
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        map.invalidateSize();
        if (boundsRef.current?.isValid()) {
          map.fitBounds(boundsRef.current, { padding: [20, 20], animate: true, duration: 0.3 });
        }
      }, 150);
    });
    if (container) ro.observe(container);

    return () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      ro.disconnect();
      map.remove();
      mapInstance.current = null;
      geoLayerRef.current = null;
      overlayRef.current = null;
      boundsRef.current = null;
      legendControlRef.current = null;
      popupRef.current = null;
    };
  }, [geojsonKey, interactive, showControls, showLabels]);

  // ─── Handle overlay URL changes ──────────────────────────────────
  // Depends on mapReady so that if overlayUrl arrives before the map
  // is ready, the effect retries once the map finishes initializing.
  useEffect(() => {
    console.log(`[SG:overlay] overlay effect: mapReady=${mapReadyRef.current}, url=${overlayUrl ? 'set' : 'null'}, overlayBounds=${overlayBounds ? 'set' : 'null'}, boundsRef=${boundsRef.current ? 'set' : 'null'}`);
    if (!mapReadyRef.current) return;
    const map = mapInstance.current;
    if (!map) return;

    // Use explicit overlayBounds from grid if provided, else geojson bounds
    const effectiveBounds = getEffectiveOverlayBounds(overlayBounds);
    if (!effectiveBounds) return;

    applyOverlay(map, effectiveBounds, overlayUrl, opacity);
  }, [overlayUrl, overlayBounds, mapReady]);

  // ─── Handle opacity changes ────────────────────────────────────────
  useEffect(() => {
    if (overlayRef.current) {
      overlayRef.current.setOpacity(opacity);
    }
  }, [opacity]);

  // ─── Handle legend visibility ──────────────────────────────────────
  useEffect(() => {
    const map = mapInstance.current;
    if (!map) return;

    if (legendControlRef.current) {
      map.removeControl(legendControlRef.current);
      legendControlRef.current = null;
    }

    if (showLegend && overlayUrl && mapReadyRef.current) {
      const legendItems = getIndexLegend(indice);
      const indexLabel = (INDEX_CONFIG[indice]?.shortLabel || 'NDVI');
      const LegendControl = L.Control.extend({
        options: { position: 'bottomleft' as L.ControlPosition },
        onAdd() {
          const div = L.DomUtil.create('div', '');
          div.style.cssText = 'background:#faf8f5;border-radius:12px;padding:10px 12px;font-family:inherit;box-shadow:0 8px 24px rgba(0,0,0,0.12);border:1px solid rgba(180,170,155,0.3);pointer-events:auto;';
          div.innerHTML = `
            <div style="font-size:11px;font-weight:600;margin-bottom:6px;color:#2d3a2d;">Leyenda ${indexLabel}</div>
            ${legendItems.map(item => `
              <div style="display:flex;align-items:center;gap:6px;margin-bottom:3px;">
                <span style="display:inline-block;width:12px;height:12px;border-radius:3px;background:${item.color};flex-shrink:0;"></span>
                <span style="font-size:10px;color:#8a7e6b;white-space:nowrap;">${item.range} &nbsp;${item.label}</span>
              </div>
            `).join('')}
          `;
          L.DomEvent.disableClickPropagation(div);
          return div;
        },
      });
      const ctrl = new LegendControl();
      ctrl.addTo(map);
      legendControlRef.current = ctrl;
    }
  }, [showLegend, overlayUrl, mapReady, indice]);

  if (!geojson) {
    return (
      <div
        className={`flex items-center justify-center bg-muted text-muted-foreground border border-border rounded-xl ${className}`}
        style={{ height }}
      >
        <p className="text-sm">Terreno sin polígono definido</p>
      </div>
    );
  }

  return (
    <div
      ref={mapRef}
      className={`w-full rounded-xl overflow-hidden ${className || ''}`}
      style={{
        height,
        opacity: mapReady ? 1 : 0,
        transition: 'opacity 0.3s ease-in',
      }}
    />
  );
});

SatelliteOverlayMap.displayName = 'SatelliteOverlayMap';
