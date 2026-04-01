import { INDEX_CONFIG, toScore, getIndexRange } from "@/config/indexConfig";
import { AnimatedNumber } from "@/components/reporte/AnimatedNumber";

interface Props {
  contenido: {
    indices?: Record<string, number | null>;
    parcela_nombre?: string;
  };
  progress?: number;
}

function scoreColor(s: number): string {
  if (s <= 30) return "#c44536";
  if (s <= 50) return "#d4973b";
  if (s <= 70) return "#84cc16";
  return "#2d7a3f";
}

function IndexCard({
  indexKey,
  value,
}: {
  indexKey: string;
  value: number;
}) {
  const config = INDEX_CONFIG[indexKey];
  if (!config) return null;

  const score = toScore(indexKey, value) ?? 0;
  const rangeInfo = getIndexRange(indexKey, value);
  const color = scoreColor(score);

  // Larger circular gauge
  const r = 30;
  const SIZE = 68;
  const circ = 2 * Math.PI * r;
  const dashOffset = circ * (1 - score / 100);

  return (
    <div
      className="glass-panel p-4 relative"
      style={{
        borderLeft: `3px solid ${color}`,
      }}
    >
      <div className="flex items-center gap-3">
        {/* Circular gauge */}
        <div className="flex-shrink-0 relative" style={{ width: 72, height: 72 }}>
          <svg width="72" height="72" viewBox={`0 0 ${SIZE} ${SIZE}`} className="gauge-circle">
            <circle
              cx={SIZE / 2} cy={SIZE / 2} r={r}
              fill="none"
              stroke="rgba(0,0,0,0.05)"
              strokeWidth="4"
            />
            <circle
              cx={SIZE / 2} cy={SIZE / 2} r={r}
              fill="none"
              stroke={color}
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={circ}
              strokeDashoffset={dashOffset}
            />
          </svg>
          <span
            className="absolute inset-0 flex items-center justify-center text-xs font-bold sg-mono"
            style={{ color, transform: "rotate(90deg)" }}
          >
            <AnimatedNumber
              value={score}
              progress={1}
              startAt={0}
              endAt={1}
              decimals={0}
            />
          </span>
        </div>

        <div className="flex-1 min-w-0">
          <p
            className="text-[11px] font-semibold tracking-[0.1em] uppercase mb-1"
            style={{ color: "var(--sg-on-surface-variant)", fontFamily: "var(--sg-font-sans)" }}
          >
            {config.label}
          </p>
          <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(0,0,0,0.06)" }}>
            <div
              className="h-full rounded-full"
              style={{
                width: `${score}%`,
                background: `linear-gradient(90deg, ${color}, ${color}dd)`,
              }}
            />
          </div>
          {/* Raw value */}
          <p
            className="text-[11px] sg-mono mt-1"
            style={{ color: "var(--sg-on-surface-variant)" }}
          >
            {value.toFixed(3)}
          </p>
          {rangeInfo?.label && (
            <p
              className="text-[11px] font-semibold mt-0.5"
              style={{ color, fontFamily: "var(--sg-font-sans)" }}
            >
              {rangeInfo.label}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export function SeccionIndice({ contenido, progress = 1 }: Props) {
  const { indices, parcela_nombre } = contenido;

  if (!indices || Object.keys(indices).length === 0) {
    return (
      <div className="glass-panel p-6 text-center">
        <p className="text-sm" style={{ color: "var(--sg-on-surface-variant)" }}>Sin datos de indices.</p>
      </div>
    );
  }

  const entries = Object.entries(indices).filter(
    ([key, value]) => INDEX_CONFIG[key] && value != null,
  ) as [string, number][];

  // Compute average score for health summary
  const avgScore = entries.length > 0
    ? entries.reduce((sum, [key, val]) => sum + (toScore(key, val) ?? 0), 0) / entries.length
    : 0;
  const avgColor = scoreColor(avgScore);

  return (
    <div>
      {/* Section label */}
      <div className="mb-2" style={{ fontFamily: "var(--sg-font-sans)" }}>
        <p
          className="text-[11px] font-semibold tracking-[0.2em] uppercase"
          style={{ color: "var(--sg-secondary)" }}
        >
          Salud
        </p>
      </div>

      <div className="mb-5">
        <h2
          className="text-3xl md:text-4xl font-bold tracking-tight"
          style={{ color: "var(--sg-primary)", fontFamily: "var(--sg-font-serif)" }}
        >
          {parcela_nombre || "Scores"}
        </h2>
      </div>

      {/* Overall health summary bar */}
      {entries.length > 1 && (
        <div className="glass-panel px-5 py-4 mb-5">
          <div className="flex items-center justify-between mb-2">
            <p
              className="text-[11px] font-semibold tracking-[0.1em] uppercase"
              style={{ color: "var(--sg-on-surface-variant)", fontFamily: "var(--sg-font-sans)" }}
            >
              Salud general
            </p>
            <span
              className="text-sm font-bold sg-mono"
              style={{ color: avgColor }}
            >
              {Math.round(avgScore)}
            </span>
          </div>
          <div className="h-2 rounded-full overflow-hidden" style={{ background: "rgba(0,0,0,0.06)" }}>
            <div
              className="h-full rounded-full transition-all"
              style={{
                width: `${avgScore}%`,
                background: `linear-gradient(90deg, ${avgColor}, ${avgColor}cc)`,
              }}
            />
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {entries.map(([key, value]) => (
          <IndexCard key={key} indexKey={key} value={value} />
        ))}
      </div>
    </div>
  );
}
