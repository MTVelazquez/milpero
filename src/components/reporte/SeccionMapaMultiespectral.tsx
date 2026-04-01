import { useMemo, useState } from "react";
import { SatelliteOverlayMap } from "@/components/remote-sensing/SatelliteOverlayMap";
import { useAnalisisSatelital } from "@/hooks/useAnalisisSatelital";
import { useGridCombinado } from "@/hooks/useGridCombinado";
import { renderGridToDataUrl } from "@/lib/colormaps";
import { COLORMAPS, COLORMAP_LABELS } from "@/lib/colormaps";
import { INDEX_CONFIG, toScore, getIndexRange } from "@/config/indexConfig";
import GlassSurface from "@/components/ui/GlassSurface";

/* ── Index definitions in display order ──────────────────── */

const INDICES = [
  { key: "ndvi", label: "NDVI", fullLabel: "Vegetacion" },
  { key: "ndmi", label: "NDMI", fullLabel: "Humedad" },
  { key: "evi", label: "EVI", fullLabel: "Vigor" },
  { key: "savi", label: "SAVI", fullLabel: "Suelo ajustado" },
  { key: "gndvi", label: "GNDVI", fullLabel: "Clorofila" },
  { key: "ndre", label: "NDRE", fullLabel: "Nitrogeno" },
];

/* ── Score color helper ──────────────────────────────────── */

function scoreColor(s: number): string {
  if (s <= 30) return "#ef4444";
  if (s <= 50) return "#f59e0b";
  if (s <= 70) return "#84cc16";
  return "#006d35";
}

/* ── Props ───────────────────────────────────────────────── */

interface Props {
  contenido: {
    geojson?: any;
    parcela_id?: string;
    indices?: Record<string, number | null>;
    overlay_urls?: Record<string, string | null>;
    parcela_nombre?: string;
    fecha?: string;
  };
  progress?: number;
}

export function SeccionMapaMultiespectral({ contenido, progress = 1 }: Props) {
  const { geojson, parcela_id, indices, parcela_nombre, fecha } = contenido;

  const [activeIdx, setActiveIdx] = useState(0);

  const { ultimo } = useAnalisisSatelital(parcela_id);
  const { data: grid } = useGridCombinado(
    ultimo?.parcela_id,
    ultimo?.fecha_captura,
    ultimo?.metadata,
  );

  // Pre-render all overlay data URLs from grid
  const overlayUrls = useMemo(() => {
    if (!grid?.indices) return {};
    const urls: Record<string, string | null> = {};
    for (const idx of INDICES) {
      if (grid.indices[idx.key]) {
        urls[idx.key] = renderGridToDataUrl(grid.indices[idx.key], idx.key);
      }
    }
    return urls;
  }, [grid]);

  // Fall back to contenido overlay_urls if grid not available
  const effectiveUrls = useMemo(() => {
    const urls = { ...contenido.overlay_urls };
    for (const [k, v] of Object.entries(overlayUrls)) {
      if (v) urls[k] = v;
    }
    return urls;
  }, [overlayUrls, contenido.overlay_urls]);

  const gridBounds = grid?.bounds ?? null;

  // Filter to indices that have data
  const availableIndices = useMemo(() => {
    return INDICES.filter((idx) => {
      const val = indices?.[idx.key];
      return val != null;
    });
  }, [indices]);

  const n = availableIndices.length;

  if (!geojson || n === 0) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-sm text-white/50">Sin datos satelitales para esta parcela.</p>
      </div>
    );
  }

  const activeIndex = availableIndices[activeIdx];
  const activeKey = activeIndex.key;
  const activeValue = indices?.[activeKey] ?? 0;
  const activeScore = toScore(activeKey, activeValue) ?? 0;
  const activeRange = getIndexRange(activeKey, activeValue);
  const activeColor = scoreColor(activeScore);
  const config = INDEX_CONFIG[activeKey];
  const cmap = COLORMAPS[activeKey] ?? COLORMAPS.ndvi;
  const labels = COLORMAP_LABELS[activeKey] ?? COLORMAP_LABELS.ndvi;

  return (
    <div className="relative w-full h-full">
      {/* ── Full-screen satellite map ──────────────────────── */}
      <div
        className="absolute inset-0"
        style={{
          left: "-15vw",
          right: "-15vw",
          transform: "translateX(-15vw)",
        }}
      >
        <SatelliteOverlayMap
          geojson={geojson}
          overlayUrl={effectiveUrls[activeKey] ?? null}
          overlayBounds={gridBounds}
          indice={activeKey}
          height="100%"
          interactive={false}
          showControls={false}
          showLegend={false}
        />
        {/* Dark gradient overlay for readability */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "linear-gradient(90deg, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0.15) 65%, rgba(0,0,0,0.3) 100%)",
          }}
        />
      </div>

      {/* ── Info panel (right side) ───────────────────────── */}
      <div
        className="absolute top-0 right-0 bottom-0 flex items-center"
        style={{
          width: "clamp(280px, 35vw, 440px)",
          padding: "24px",
        }}
      >
        <GlassSurface
          width="100%"
          height="auto"
          borderRadius={24}
          backgroundOpacity={0.15}
          blur={14}
          brightness={30}
          opacity={0.85}
          saturation={1.2}
          className="w-full"
          style={{ minHeight: "auto" }}
        >
          <div className="flex flex-col justify-center px-6 py-8 w-full">
            {/* Section label */}
            <p
              className="text-[11px] font-semibold tracking-[0.2em] uppercase mb-3"
              style={{ color: "rgba(255,255,255,0.5)", fontFamily: "var(--sg-font-sans)" }}
            >
              Analisis Multiespectral
            </p>

            {/* Index name */}
            <div
              style={{
                transition: "opacity 0.35s ease",
              }}
            >
              <h2
                className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-1"
                style={{ fontFamily: "var(--sg-font-serif)" }}
              >
                {activeIndex.label}
              </h2>
              <p
                className="text-sm mb-6 leading-relaxed"
                style={{ color: "rgba(255,255,255,0.8)", fontFamily: "var(--sg-font-sans)" }}
              >
                {config?.description ?? activeIndex.fullLabel}
              </p>
            </div>

            {/* Score circle + value */}
            <div className="flex items-center gap-6 mb-6">
              {/* Circular gauge */}
              <div className="relative flex-shrink-0" style={{ width: 72, height: 72 }}>
                <svg width="72" height="72" viewBox="0 0 72 72">
                  <circle
                    cx="36" cy="36" r="30"
                    fill="none"
                    stroke="rgba(255,255,255,0.1)"
                    strokeWidth="5"
                  />
                  <circle
                    cx="36" cy="36" r="30"
                    fill="none"
                    stroke={activeColor}
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeDasharray={2 * Math.PI * 30}
                    strokeDashoffset={2 * Math.PI * 30 * (1 - activeScore / 100)}
                    style={{ transition: "stroke-dashoffset 0.4s ease-out, stroke 0.4s ease" }}
                  />
                </svg>
                <span
                  className="absolute inset-0 flex items-center justify-center text-lg font-bold text-white"
                >
                  {Math.round(activeScore)}
                </span>
              </div>

              <div>
                <p className="text-2xl font-bold text-white sg-mono">
                  {activeValue.toFixed(3)}
                </p>
                {activeRange?.label && (
                  <p
                    className="text-sm font-semibold mt-0.5"
                    style={{ color: activeColor, fontFamily: "var(--sg-font-sans)" }}
                  >
                    {activeRange.label}
                  </p>
                )}
              </div>
            </div>

            {/* Colormap legend */}
            <div style={{ marginTop: 24, width: "100%" }}>
              <div
                className="rounded-full overflow-hidden mb-2"
                style={{
                  height: 5,
                  width: "100%",
                  background: `linear-gradient(to right, ${cmap.colors.join(", ")})`,
                  transition: "background 0.4s ease",
                }}
              />
              <div
                className="flex justify-between text-[10px] font-medium"
                style={{ color: "rgba(255,255,255,0.5)", fontFamily: "var(--sg-font-sans)" }}
              >
                <span>{labels.low}</span>
                <span>{labels.mid}</span>
                <span>{labels.high}</span>
              </div>
            </div>

            {/* Interactive index pill tabs */}
            <div className="flex gap-2.5" style={{ marginTop: 20 }}>
              {availableIndices.map((idx, i) => (
                <button
                  key={idx.key}
                  type="button"
                  onClick={() => setActiveIdx(i)}
                  className="flex flex-col items-center gap-1 cursor-pointer bg-transparent border-none p-0"
                  aria-label={`Ver indice ${idx.label}`}
                  aria-pressed={i === activeIdx}
                >
                  <div
                    className="rounded-full transition-all duration-300"
                    style={{
                      width: i === activeIdx ? 28 : 8,
                      height: 8,
                      background: i === activeIdx ? "white" : "rgba(255,255,255,0.3)",
                    }}
                  />
                  <span
                    className="text-[9px] font-medium transition-opacity duration-300"
                    style={{
                      color: i === activeIdx ? "white" : "transparent",
                      fontFamily: "var(--sg-font-sans)",
                    }}
                  >
                    {idx.label}
                  </span>
                </button>
              ))}
            </div>

            {/* Date */}
            {fecha && (
              <p
                className="text-[11px]"
                style={{ color: "rgba(255,255,255,0.5)", fontFamily: "var(--sg-font-sans)", marginTop: 16 }}
              >
                Captura: {fecha}
              </p>
            )}
          </div>
        </GlassSurface>
      </div>

      {/* ── Parcela name overlay (top left) ────────────────── */}
      {parcela_nombre && (
        <div className="absolute top-6 left-6">
          <GlassSurface
            width="auto"
            height="auto"
            borderRadius={12}
            backgroundOpacity={0.1}
            blur={12}
            brightness={25}
            opacity={0.8}
            className="inline-flex"
          >
            <div className="px-4 py-2">
              <p
                className="text-[11px] font-semibold tracking-[0.15em] uppercase text-white/70"
                style={{ fontFamily: "var(--sg-font-sans)" }}
              >
                {parcela_nombre}
              </p>
            </div>
          </GlassSurface>
        </div>
      )}
    </div>
  );
}
