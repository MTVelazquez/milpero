import { useEffect, useRef, useMemo } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useDatosGPS } from "@/hooks/useDatosIntegracion";
import { useHasIntegracion } from "@/hooks/useIntegraciones";
import { Skeleton } from "@/components/ui/skeleton";
import { Tractor, MapPin, Route } from "lucide-react";
import { useNavigate } from "react-router-dom";

function formatDayLabel(isoDay: string | null): string {
  if (!isoDay) return "hoy";
  const today = new Date().toISOString().slice(0, 10);
  if (isoDay === today) return "hoy";
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  if (isoDay === yesterday) return "ayer";
  const d = new Date(isoDay + "T12:00:00");
  return d.toLocaleDateString("es-MX", { day: "numeric", month: "short" });
}

interface Props {
  parcelaId?: string | null;
  integracionUsuarioId?: string | null;
}

function haversine(a: [number, number], b: [number, number]): number {
  const R = 6371;
  const dLat = ((b[0] - a[0]) * Math.PI) / 180;
  const dLng = ((b[1] - a[1]) * Math.PI) / 180;
  const sin2 =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((a[0] * Math.PI) / 180) *
      Math.cos((b[0] * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(sin2), Math.sqrt(1 - sin2));
}

export function GpsTractoresBlock({ parcelaId }: Props) {
  const navigate = useNavigate();
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layersRef = useRef<L.LayerGroup | null>(null);
  const rafRef = useRef<number>(0);
  const { connected } = useHasIntegracion("campo");
  const { ultimaPosicion, ultimoTimestamp, rutaDelDia, isLoading, latestDay } =
    useDatosGPS(parcelaId ?? undefined);

  // Stable points derived from latest-day route (oldest → newest)
  const points = useMemo(() => {
    if (rutaDelDia.length === 0) return [];
    return rutaDelDia
      .filter((v) => v.lat && v.lng)
      .map((v) => [v.lat, v.lng] as [number, number]);
  }, [rutaDelDia]);

  // Stats: distance + time since last position
  const stats = useMemo(() => {
    if (rutaDelDia.length === 0) return null;
    const minAgo = ultimoTimestamp
      ? Math.round((Date.now() - new Date(ultimoTimestamp).getTime()) / 60000)
      : null;
    let totalKm = 0;
    for (let i = 1; i < points.length; i++) {
      totalKm += haversine(points[i - 1], points[i]);
    }
    return { minAgo, totalKm };
  }, [rutaDelDia, points, ultimoTimestamp]);

  // Whether the map div is rendered (not behind loading/empty guard)
  const showMap = connected && !isLoading && points.length > 0;

  // Keep current bounds in a ref so ResizeObserver can re-fit
  const boundsRef = useRef<L.LatLngBounds | null>(null);

  // Create map when the container div becomes available.
  useEffect(() => {
    if (!showMap || !containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: [0, 0],
      zoom: 2,
      zoomControl: false,
      scrollWheelZoom: false,
      doubleClickZoom: false,
      touchZoom: false,
      boxZoom: false,
      dragging: true,
      attributionControl: false,
    });

    L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
      { maxZoom: 19 }
    ).addTo(map);

    layersRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    // Invalidate after first paint so Leaflet picks up real container size
    rafRef.current = requestAnimationFrame(() => {
      map.invalidateSize();
      if (boundsRef.current?.isValid()) {
        map.fitBounds(boundsRef.current, { padding: [20, 20], maxZoom: 16, animate: false });
      }
    });

    return () => {
      cancelAnimationFrame(rafRef.current);
      map.remove();
      mapRef.current = null;
      layersRef.current = null;
    };
  }, [showMap]);

  // Re-center map on container resize (block width cycling, window resize)
  useEffect(() => {
    const el = containerRef.current;
    const map = mapRef.current;
    if (!el || !map) return;

    const ro = new ResizeObserver(() => {
      map.invalidateSize();
      if (boundsRef.current?.isValid()) {
        map.fitBounds(boundsRef.current, { padding: [20, 20], maxZoom: 16, animate: false });
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [showMap]);

  // Update layers when points change (without recreating the map)
  useEffect(() => {
    const map = mapRef.current;
    const layers = layersRef.current;
    if (!map || !layers) return;

    layers.clearLayers();
    boundsRef.current = null;

    if (points.length === 0) return;

    // Route polyline (oldest → newest)
    const polyline = L.polyline(points, {
      color: "#f9a825",
      weight: 3,
      opacity: 0.8,
    });
    layers.addLayer(polyline);

    // Latest position marker (last element = newest)
    const latest = points[points.length - 1];
    layers.addLayer(
      L.circleMarker(latest, {
        radius: 8,
        fillColor: "#2e7d32",
        color: "#fff",
        weight: 2,
        fillOpacity: 1,
      })
    );

    // Fit view to route
    const bounds = polyline.getBounds();
    boundsRef.current = bounds;
    if (bounds.isValid()) {
      map.invalidateSize();
      map.fitBounds(bounds, { padding: [20, 20], maxZoom: 16, animate: false });
    }
  }, [points]);

  // ── Render states ─────────────────────────────────────────

  if (!connected) {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[120px] text-center gap-3 p-4">
        <Tractor className="h-8 w-8 text-muted-foreground/30" />
        <p className="text-sm text-muted-foreground">
          GPS de maquinaria no conectado
        </p>
        <button
          onClick={() => navigate("/integrations")}
          className="text-xs font-semibold px-4 py-2 rounded-full text-white"
          style={{ background: "#2e7d32" }}
        >
          Conectar GPS
        </button>
      </div>
    );
  }

  if (isLoading) {
    return <Skeleton className="w-full h-full min-h-[200px] rounded-lg" />;
  }

  if (points.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[150px] text-center gap-2">
        <Tractor className="h-8 w-8 text-muted-foreground/30" />
        <p className="text-sm text-muted-foreground">Sin datos GPS recientes</p>
      </div>
    );
  }

  const dayLabel = formatDayLabel(latestDay);

  return (
    <div className="flex flex-col h-full">
      <div
        ref={containerRef}
        className="w-full flex-1 min-h-[160px] rounded-lg overflow-hidden"
      />
      <div className="flex items-center gap-4 px-2 pt-2 pb-0.5 text-[11px] text-muted-foreground">
        <span className="flex items-center gap-1">
          <MapPin className="h-3 w-3" />
          {stats?.minAgo != null
            ? stats.minAgo < 1
              ? "Ahora mismo"
              : `Hace ${stats.minAgo} min`
            : "---"}
        </span>
        <span className="flex items-center gap-1">
          <Route className="h-3 w-3" />
          {stats ? `${stats.totalKm.toFixed(1)} km ${dayLabel}` : "---"}
        </span>
        {ultimaPosicion?.velocidad != null && (
          <span className="ml-auto font-medium" style={{ color: "#2e7d32" }}>
            {Number(ultimaPosicion.velocidad).toFixed(0)} km/h
          </span>
        )}
      </div>
    </div>
  );
}
