import { SatelliteOverlayMap } from "@/components/remote-sensing/SatelliteOverlayMap";
import { useAnalisisSatelital } from "@/hooks/useAnalisisSatelital";
import { useIndexOverlayUrl } from "@/hooks/useGridCombinado";
import { COLORMAPS, COLORMAP_LABELS } from "@/lib/colormaps";

interface Props {
  contenido: {
    geojson?: any;
    overlay_url?: string | null;
    parcela_id?: string;
    indice?: string;
    caption?: string;
  };
  progress?: number;
}

export function SeccionMapa({ contenido, progress = 1 }: Props) {
  const { geojson, overlay_url, parcela_id, indice = "ndvi", caption } = contenido;

  const { ultimo } = useAnalisisSatelital(parcela_id);
  const effectiveIndice = indice === "rgb" ? "ndvi" : indice;
  const { url: liveOverlayUrl, bounds: gridBounds } = useIndexOverlayUrl(ultimo, effectiveIndice);
  const finalOverlayUrl = indice === "rgb" ? null : (liveOverlayUrl || overlay_url || null);

  const cmap = COLORMAPS[effectiveIndice] ?? COLORMAPS.ndvi;
  const labels = COLORMAP_LABELS[effectiveIndice] ?? COLORMAP_LABELS.ndvi;

  if (!geojson) {
    return (
      <div className="glass-panel p-8 text-center">
        <p className="text-sm" style={{ color: "var(--sg-on-surface-variant)" }}>
          Sin datos de parcela para mostrar el mapa.
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* Section label */}
      <div className="mb-2" style={{ fontFamily: "var(--sg-font-sans)" }}>
        <p
          className="text-[11px] font-semibold tracking-[0.2em] uppercase"
          style={{ color: "var(--sg-secondary)" }}
        >
          Satelite
        </p>
      </div>

      {/* Title */}
      <div className="mb-5">
        <h2
          className="text-3xl md:text-4xl font-bold tracking-tight"
          style={{ color: "var(--sg-primary)", fontFamily: "var(--sg-font-serif)" }}
        >
          Vista satelital
        </h2>
      </div>

      {/* Map container */}
      <div className="relative">
        <div
          style={{
            pointerEvents: "auto",
          }}
        >
          <div
            className="rounded-2xl overflow-hidden"
            style={{
              maxWidth: 900,
              margin: "0 auto",
              aspectRatio: "16 / 10",
            }}
          >
            <SatelliteOverlayMap
              geojson={geojson}
              overlayUrl={finalOverlayUrl}
              overlayBounds={gridBounds}
              indice={indice === "rgb" ? undefined : indice}
              height="100%"
              interactive={true}
              showControls={false}
              showLegend={false}
            />
          </div>
        </div>

        {/* Glass panel legend overlay */}
        <div
          className="glass-panel-sm px-4 py-3 mt-4 mx-auto"
          style={{
            maxWidth: 360,
          }}
        >
          <div
            className="rounded-full overflow-hidden mb-2"
            style={{
              height: 6,
              background: `linear-gradient(to right, ${cmap.colors.join(", ")})`,
            }}
          />
          <div
            className="flex justify-between text-[10px] font-medium"
            style={{ color: "var(--sg-on-surface-variant)", fontFamily: "var(--sg-font-sans)" }}
          >
            <span>{labels.low}</span>
            <span>{labels.mid}</span>
            <span>{labels.high}</span>
          </div>
        </div>
      </div>

      {/* Caption */}
      {caption && (
        <p
          className="text-sm text-center mt-4 italic"
          style={{ color: "var(--sg-on-surface-variant)", fontFamily: "var(--sg-font-sans)" }}
        >
          {caption}
        </p>
      )}
    </div>
  );
}
