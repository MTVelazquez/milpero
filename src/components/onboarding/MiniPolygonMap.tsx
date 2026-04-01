import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

interface MiniPolygonMapProps {
  geojson: any;
  center: [number, number];
  className?: string;
}

export default function MiniPolygonMap({ geojson, center, className = '' }: MiniPolygonMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstance.current) return;

    const map = L.map(mapRef.current, {
      zoomControl: false,
      attributionControl: false,
      dragging: false,
      scrollWheelZoom: false,
      doubleClickZoom: false,
      touchZoom: false,
      boxZoom: false,
      keyboard: false,
    }).setView(center, 13);


    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 18,
    }).addTo(map);

    try {
      const geoLayer = L.geoJSON(geojson, {
        style: {
          color: '#22c55e',
          weight: 2,
          fillColor: '#22c55e',
          fillOpacity: 0.25,
        },
      }).addTo(map);

      map.fitBounds(geoLayer.getBounds(), { padding: [15, 15] });
    } catch {
      // fallback to center
    }

    mapInstance.current = map;

    return () => {
      map.remove();
      mapInstance.current = null;
    };
  }, [geojson, center]);

  return <div ref={mapRef} className={className} />;
}
