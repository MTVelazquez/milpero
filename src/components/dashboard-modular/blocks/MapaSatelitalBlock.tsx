import { useState } from "react";
import { useAnalisisSatelital } from "@/hooks/useAnalisisSatelital";
import { useIndexOverlayUrl } from "@/hooks/useGridCombinado";
import { useParcelas } from "@/hooks/useParcelas";
import { SatelliteOverlayMap } from "@/components/remote-sensing/SatelliteOverlayMap";
import { Skeleton } from "@/components/ui/skeleton";
import { MapPin } from "lucide-react";

interface Props {
  parcelaId?: string | null;
}

type Layer = "rgb" | "ndvi" | "ndmi";

const LAYERS: { key: Layer; label: string }[] = [
  { key: "rgb", label: "Satelite" },
  { key: "ndvi", label: "NDVI" },
  { key: "ndmi", label: "NDMI" },
];

export function MapaSatelitalBlock({ parcelaId }: Props) {
  const [layer, setLayer] = useState<Layer>("ndvi");
  const { parcelas } = useParcelas();
  const parcela = parcelaId
    ? parcelas.find((p) => p.id === parcelaId)
    : parcelas[0];

  const { ultimo, isLoading } = useAnalisisSatelital(parcela?.id);
  const effectiveIndex = layer === "rgb" ? "ndvi" : layer;
  const { url: gridOverlayUrl, bounds: blockGridBounds } = useIndexOverlayUrl(
    layer !== "rgb" ? ultimo : null,
    effectiveIndex,
  );

  if (isLoading) {
    return <Skeleton className="w-full h-full min-h-[200px] rounded-lg" />;
  }

  if (!parcela) {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[200px] text-center gap-2">
        <MapPin className="h-8 w-8 text-muted-foreground/30" />
        <p className="text-sm text-muted-foreground">
          Agrega una parcela para ver el mapa satelital
        </p>
      </div>
    );
  }

  const overlayUrl = layer === "rgb" ? null : gridOverlayUrl;

  return (
    <div className="w-full h-full min-h-[200px] relative rounded-lg overflow-hidden">
      <SatelliteOverlayMap
        geojson={parcela.geojson}
        overlayUrl={overlayUrl}
        overlayBounds={blockGridBounds}
        indice={layer === "rgb" ? undefined : layer}
        opacity={layer === "rgb" ? 0 : 1}
        height="100%"
        interactive
        className="absolute inset-0"
      />

      {/* Layer tabs */}
      <div className="absolute top-2 left-2 flex gap-1 z-[1000]">
        {LAYERS.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setLayer(key)}
            className="px-2.5 py-1 rounded-full text-[10px] font-semibold transition-all"
            style={{
              background: layer === key ? "#2e7d32" : "rgba(255,255,255,0.9)",
              color: layer === key ? "#fff" : "#1a1a1a",
              backdropFilter: "blur(4px)",
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Parcela name badge */}
      <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 z-[1000]">
        <span className="text-[10px] font-medium text-[#1a1a1a]">
          {parcela.nombre}
        </span>
      </div>
    </div>
  );
}
