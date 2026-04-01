import { useAnalisisSatelital } from "@/hooks/useAnalisisSatelital";
import { useParcelas } from "@/hooks/useParcelas";
import { Skeleton } from "@/components/ui/skeleton";
import { Leaf } from "lucide-react";

interface Props {
  parcelaId?: string | null;
}

const INDICES = [
  { key: "ndvi", label: "NDVI", color: "#2e7d32", min: 0, max: 1 },
  { key: "ndmi", label: "NDMI", color: "#1565c0", min: -1, max: 1 },
  { key: "evi", label: "EVI", color: "#e65100", min: 0, max: 1 },
  { key: "savi", label: "SAVI", color: "#6a1b9a", min: 0, max: 1 },
  { key: "gndvi", label: "GNDVI", color: "#00897b", min: 0, max: 1 },
  { key: "ndre", label: "NDRE", color: "#d32f2f", min: 0, max: 1 },
];

/** Read index value from direct column or metadata */
function getIndexValue(analisis: any, indexKey: string): number | null {
  if (!analisis) return null;
  // Direct column (ndvi_promedio, ndmi_promedio, etc.)
  const col = analisis[`${indexKey}_promedio`];
  if (col != null) return Number(col);
  // Metadata (gndvi, ndre stored in metadata.estadisticas_detalladas)
  let meta = analisis.metadata;
  if (!meta) return null;
  if (Array.isArray(meta)) meta = meta[0];
  if (typeof meta === 'string') {
    try { meta = JSON.parse(meta); } catch { return null; }
  }
  return meta?.estadisticas_detalladas?.[indexKey]?.promedio ?? null;
}

/** Convert raw index value to 0-100 score */
function toScore(value: number | null, min: number, max: number): number | null {
  if (value == null) return null;
  const clamped = Math.max(min, Math.min(max, value));
  return ((clamped - min) / (max - min)) * 100;
}

/** Score color: green >70, yellow 40-70, red <40 */
function scoreColor(score: number | null): string {
  if (score == null) return "#9e9e9e";
  if (score > 70) return "#22c55e";
  if (score >= 40) return "#eab308";
  return "#ef4444";
}

export function IndicesResumenBlock({ parcelaId }: Props) {
  const { parcelas } = useParcelas();
  const parcela = parcelaId
    ? parcelas.find((p) => p.id === parcelaId)
    : parcelas[0];

  const { ultimo, isLoading } = useAnalisisSatelital(parcela?.id);

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 gap-3 p-1">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <Skeleton key={i} className="h-20 rounded-lg" />
        ))}
      </div>
    );
  }

  if (!ultimo) {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[100px] text-center gap-2">
        <Leaf className="h-8 w-8 text-muted-foreground/30" />
        <p className="text-sm text-muted-foreground">
          Sin datos satelitales disponibles
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 p-1">
      {INDICES.map(({ key, label, color, min, max }) => {
        const raw = getIndexValue(ultimo, key);
        const score = toScore(raw, min, max);
        const sColor = scoreColor(score);

        return (
          <div
            key={key}
            className="rounded-lg p-3"
            style={{
              background: `${color}08`,
              border: `1px solid ${color}20`,
            }}
          >
            <div className="flex items-center justify-between mb-1">
              <p
                className="text-[10px] font-semibold uppercase tracking-wider"
                style={{ color }}
              >
                {label}
              </p>
              {score != null && (
                <span
                  className="text-[10px] font-bold px-1.5 py-0.5 rounded-full"
                  style={{
                    background: `${sColor}15`,
                    color: sColor,
                  }}
                >
                  {score.toFixed(0)}/100
                </span>
              )}
            </div>

            <p className="text-2xl font-serif font-bold text-[#1a1a1a] mt-0.5">
              {raw != null ? raw.toFixed(2) : "---"}
            </p>

            {/* Progress bar */}
            {score != null && (
              <div className="mt-1.5 h-1.5 rounded-full overflow-hidden" style={{ background: "#e0e0e0" }}>
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${Math.max(0, Math.min(100, score))}%`,
                    background: sColor,
                  }}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
