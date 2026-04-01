import { useEffect, useRef, forwardRef, useImperativeHandle } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

interface ParcelaMapProps {
  geojson?: any;
  height?: string;
  interactive?: boolean;
  showControls?: boolean;
  /**
   * Extra padding (in px) used when auto-fitting the polygon bounds.
   * Useful to visually center the polygon inside non-symmetric containers.
   */
  fitPadding?: { top: number; right: number; bottom: number; left: number };
  className?: string;
}

export interface ParcelaMapHandle {
  zoomIn: () => void;
  zoomOut: () => void;
  resetView: () => void;
}

export const ParcelaMap = forwardRef<ParcelaMapHandle, ParcelaMapProps>(({ 
  geojson, 
  height = "400px", 
  interactive = true, 
  showControls = false,
  fitPadding,
  className
}, ref) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<L.Map | null>(null);
  const geoLayerRef = useRef<L.GeoJSON | null>(null);

  useImperativeHandle(ref, () => ({
    zoomIn: () => {
      mapInstance.current?.zoomIn();
    },
    zoomOut: () => {
      mapInstance.current?.zoomOut();
    },
    resetView: () => {
      if (geoLayerRef.current && mapInstance.current) {
        const bounds = geoLayerRef.current.getBounds();
        if (bounds.isValid()) {
          mapInstance.current.fitBounds(bounds, { padding: [20, 20] });
        }
      } else if (mapInstance.current) {
        mapInstance.current.setView([23.6, -102.5], 5);
      }
    },
  }));

  useEffect(() => {
    if (!mapRef.current) return;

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
    });

    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 19,
    }).addTo(map);

    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 19,
    }).addTo(map);

    if (geojson) {
      try {
        const geoLayer = L.geoJSON(geojson, {
          style: {
            color: "#C4724E",
            weight: 3,
            fillColor: "#C4724E",
            fillOpacity: 0.25,
          }
        }).addTo(map);
        geoLayerRef.current = geoLayer;
        const bounds = geoLayer.getBounds();
        if (bounds.isValid()) {
          const pad = fitPadding ?? { top: 20, right: 20, bottom: 20, left: 20 };

          // Delay fitBounds so the container has its final size
          setTimeout(() => {
            map.invalidateSize();
            map.fitBounds(bounds, {
              paddingTopLeft: [pad.left, pad.top],
              paddingBottomRight: [pad.right, pad.bottom],
              animate: false,
            });
          }, 100);
        }
      } catch (error) {
        console.warn('Error fitting bounds to GeoJSON:', error);
      }
    }

    mapInstance.current = map;

    return () => {
      map.remove();
      mapInstance.current = null;
      geoLayerRef.current = null;
    };
  }, [geojson, interactive, showControls]);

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
      style={{ height, zIndex: 0 }}
    />
  );
});

ParcelaMap.displayName = 'ParcelaMap';
