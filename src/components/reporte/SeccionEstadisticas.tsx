import { AnimatedNumber } from "@/components/reporte/AnimatedNumber";

interface StatItem {
  label: string;
  valor: string | number;
  unidad?: string;
  icono?: string;
}

interface Props {
  contenido: {
    stats?: StatItem[];
    titulo?: string;
  };
  progress?: number;
}

function parseNumeric(val: string | number): { num: number; suffix: string; decimals: number } | null {
  if (typeof val === "number") return { num: val, suffix: "", decimals: val % 1 !== 0 ? 3 : 0 };
  const match = String(val).match(/^(-?\d+(?:\.\d+)?)\s*(%?)$/);
  if (!match) return null;
  const num = parseFloat(match[1]);
  const decimals = match[1].includes(".") ? match[1].split(".")[1].length : 0;
  return { num, suffix: match[2], decimals };
}

/** Pick gauge color based on fill percentage (0-1) */
function gaugeGradient(pct: number): [string, string] {
  if (pct >= 0.7) return ["#2d7a3f", "#6bc77b"];
  if (pct >= 0.4) return ["#d4973b", "#f0c56e"];
  return ["#c44536", "#e88a7e"];
}

function StatCard({ stat, index }: { stat: StatItem; index: number }) {
  const parsed = parseNumeric(stat.valor);

  const numVal = parsed?.num ?? 0;
  // Normalize to 0-1 for the gauge: % -> /100, otherwise use a sensible max
  const pct = parsed?.suffix === "%"
    ? Math.min(numVal / 100, 1)
    : Math.min(numVal / Math.max(numVal * 1.3, 10), 1);

  const [colorA, colorB] = gaugeGradient(pct);
  const gradId = `gauge-grad-${index}`;

  // Gauge geometry — viewport-relative sizing
  const R = 52;
  const STROKE = 7;
  const SIZE = 130; // SVG viewBox size stays fixed; container scales via CSS
  const CX = SIZE / 2;
  const circ = 2 * Math.PI * R;
  const dashOffset = circ * (1 - pct);

  return (
    <div
      className="glass-panel flex flex-col items-center justify-center py-7 px-4"
      style={{
        opacity: 1,
        transform: "scale(1)",
      }}
    >
      {/* Icon if present */}
      {stat.icono && (
        <span className="text-2xl mb-2">{stat.icono}</span>
      )}

      {/* Large circular gauge with number inside */}
      <div className="relative" style={{ width: "clamp(100px, 16vmin, 180px)", height: "clamp(100px, 16vmin, 180px)" }}>
        <svg
          width="100%"
          height="100%"
          viewBox={`0 0 ${SIZE} ${SIZE}`}
          className="gauge-circle"
        >
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={colorA} />
              <stop offset="100%" stopColor={colorB} />
            </linearGradient>
          </defs>
          {/* Track */}
          <circle
            cx={CX} cy={CX} r={R}
            fill="none"
            stroke="rgba(0,0,0,0.05)"
            strokeWidth={STROKE}
          />
          {/* Filled arc */}
          <circle
            cx={CX} cy={CX} r={R}
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth={STROKE}
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={dashOffset}
          />
        </svg>

        {/* Number centered inside the ring */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center"
        >
          <span
            className="text-3xl font-bold leading-none tracking-tight sg-mono"
            style={{
              color: colorA,
            }}
          >
            {parsed ? (
              <AnimatedNumber
                value={parsed.num}
                decimals={parsed.decimals}
                suffix={parsed.suffix}
              />
            ) : (
              String(stat.valor)
            )}
          </span>
          {stat.unidad && (
            <span
              className="text-[10px] font-medium mt-0.5"
              style={{ color: "var(--sg-on-surface-variant)", fontFamily: "var(--sg-font-sans)" }}
            >
              {stat.unidad}
            </span>
          )}
        </div>
      </div>

      {/* Label below */}
      <p
        className="text-[11px] font-semibold tracking-[0.08em] uppercase text-center mt-4 leading-tight"
        style={{ color: "var(--sg-on-surface-variant)", fontFamily: "var(--sg-font-sans)" }}
      >
        {stat.label}
      </p>
    </div>
  );
}

export function SeccionEstadisticas({ contenido, progress = 1 }: Props) {
  const { stats, titulo } = contenido;

  if (!stats || stats.length === 0) {
    return (
      <div className="glass-panel p-6 text-center">
        <p className="text-sm" style={{ color: "var(--sg-on-surface-variant)" }}>Sin estadisticas.</p>
      </div>
    );
  }

  // Decide grid cols based on count
  const cols = stats.length <= 2
    ? "grid-cols-2"
    : stats.length === 3
      ? "grid-cols-3"
      : "grid-cols-2 md:grid-cols-4";

  return (
    <div>
      {/* Section label */}
      <div className="mb-2" style={{ fontFamily: "var(--sg-font-sans)" }}>
        <p
          className="text-[11px] font-semibold tracking-[0.2em] uppercase"
          style={{ color: "var(--sg-secondary)" }}
        >
          Vitalidad
        </p>
      </div>

      {/* Title */}
      <div className="mb-5">
        <h2
          className="text-3xl md:text-4xl font-bold tracking-tight"
          style={{ color: "var(--sg-primary)", fontFamily: "var(--sg-font-serif)" }}
        >
          {titulo || "Estado actual"}
        </h2>
        <p
          className="text-sm mt-1"
          style={{ color: "var(--sg-on-surface-variant)", fontFamily: "var(--sg-font-sans)" }}
        >
          {stats.length} indicador{stats.length > 1 ? "es" : ""} monitoreado{stats.length > 1 ? "s" : ""}
        </p>
      </div>

      {/* Gold separator */}
      <div className="gold-accent-line mb-6" />

      {/* Uniform gauge grid */}
      <div className={`grid ${cols} gap-4 md:gap-6`}>
        {stats.map((stat, i) => (
          <StatCard key={i} stat={stat} index={i} />
        ))}
      </div>
    </div>
  );
}
