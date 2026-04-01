import { useMemo } from "react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import { INDEX_CONFIG } from "@/config/indexConfig";

interface Props {
  contenido: {
    datos?: Array<{ fecha: string; [key: string]: any }>;
    indices?: string[];
    caption?: string;
  };
  progress?: number;
}

const COLORS: Record<string, string> = {
  ndvi: "#006d35",
  ndmi: "#1e88e5",
  evi: "#ff9800",
  savi: "#8bc34a",
  gndvi: "#9c27b0",
  ndre: "#d32f2f",
};

/* -- Static Recharts prop objects (hoisted to avoid re-creation per frame) -- */
const AXIS_TICK = { fontSize: 11, fill: "#888", fontFamily: "var(--sg-font-sans)" } as const;
const TOOLTIP_STYLE = {
  borderRadius: 12,
  border: "1px solid rgba(0,0,0,0.08)",
  fontSize: 12,
  fontFamily: "var(--sg-font-sans)",
  background: "rgba(255,255,255,0.9)",
  backdropFilter: "blur(8px)",
} as const;
const LEGEND_STYLE = { fontSize: 12, fontFamily: "var(--sg-font-sans)" } as const;
const DOT_STYLE = { r: 3 } as const;
const ACTIVE_DOT_STYLE = { r: 5 } as const;
const CHART_MARGIN = { top: 5, right: 20, bottom: 5, left: 0 } as const;

function computeInsights(datos: Array<Record<string, any>>): string[] {
  const insights: string[] = [];
  try {
    const vals = datos
      .filter((d) => d.ndvi != null)
      .map((d) => ({ fecha: String(d.fecha), v: Number(d.ndvi) }));
    if (vals.length < 2) return insights;

    const max = vals.reduce((a, b) => (a.v > b.v ? a : b));
    const min = vals.reduce((a, b) => (a.v < b.v ? a : b));
    insights.push(`NDVI maximo: ${max.v.toFixed(3)} (${max.fecha})`);
    insights.push(`Punto mas bajo: ${min.v.toFixed(3)} (${min.fecha})`);

    const first = vals[0].v;
    const last = vals[vals.length - 1].v;
    const diff = last - first;
    if (Math.abs(diff) < 0.05) insights.push("Tendencia: estable");
    else if (diff > 0) insights.push("Tendencia: mejorando");
    else insights.push("Tendencia: en declive");
  } catch { /* ignore */ }
  return insights;
}

export function SeccionGrafica({ contenido, progress = 1 }: Props) {
  const { datos, indices, caption } = contenido;

  const insights = useMemo(() => computeInsights(datos ?? []), [datos]);

  const subtitle = useMemo(() => {
    if (!datos || datos.length < 2) return "Monitoreo satelital continuo";
    try {
      const d0 = new Date(datos[0].fecha);
      const d1 = new Date(datos[datos.length - 1].fecha);
      const months = Math.max(1, Math.round((d1.getTime() - d0.getTime()) / (30.44 * 86400000)));
      return `${months} meses de monitoreo satelital continuo`;
    } catch {
      return "Monitoreo satelital continuo";
    }
  }, [datos]);

  if (!datos || datos.length === 0) {
    return (
      <div className="glass-panel p-6 text-center">
        <p className="text-sm" style={{ color: "var(--sg-on-surface-variant)" }}>Sin datos para graficar.</p>
      </div>
    );
  }

  const activeIndices = indices ?? ["ndvi"];

  return (
    <div>
      {/* Section label */}
      <div className="mb-2" style={{ fontFamily: "var(--sg-font-sans)" }}>
        <p
          className="text-[11px] font-semibold tracking-[0.2em] uppercase"
          style={{ color: "var(--sg-secondary)" }}
        >
          Analítica
        </p>
      </div>

      {/* Title */}
      <div className="mb-5">
        <h2
          className="text-3xl md:text-4xl font-bold tracking-tight"
          style={{ color: "var(--sg-primary)", fontFamily: "var(--sg-font-serif)" }}
        >
          Evolucion historica
        </h2>
        <p
          className="text-sm mt-1"
          style={{ color: "var(--sg-on-surface-variant)", fontFamily: "var(--sg-font-sans)" }}
        >
          {subtitle}
        </p>
      </div>

      {/* Chart in glass panel — fully visible */}
      <div className="glass-panel-elevated p-5">
        <div style={{ position: "relative" as const, overflow: "hidden" as const, height: "clamp(300px, 45vh, 500px)" }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={datos} margin={CHART_MARGIN}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" />
              <XAxis dataKey="fecha" tick={AXIS_TICK} tickLine={false} />
              <YAxis tick={AXIS_TICK} tickLine={false} domain={[0, 1]} />
              <Tooltip contentStyle={TOOLTIP_STYLE} />
              <Legend iconSize={8} wrapperStyle={LEGEND_STYLE} />
              {activeIndices.map((idx) => (
                <Line
                  key={idx}
                  type="monotone"
                  dataKey={idx}
                  name={INDEX_CONFIG[idx]?.shortLabel ?? idx.toUpperCase()}
                  stroke={COLORS[idx] ?? "#666"}
                  strokeWidth={2}
                  dot={DOT_STYLE}
                  activeDot={ACTIVE_DOT_STYLE}
                  connectNulls
                  isAnimationActive={false}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Caption */}
      {caption && (
        <p
          className="text-sm text-center italic mt-3"
          style={{ color: "var(--sg-on-surface-variant)", fontFamily: "var(--sg-font-sans)" }}
        >
          {caption}
        </p>
      )}

      {/* Insights in glass panels */}
      {insights.length > 0 && (
        <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-3">
          {insights.map((ins, i) => {
            const emoji = ins.includes("maximo") ? "📈" : ins.includes("bajo") ? "📉" : "📊";
            const isNeg = ins.includes("declive") || ins.includes("bajo");
            return (
              <div
                key={i}
                className={isNeg ? "glass-panel-warning px-4 py-3" : "glass-panel-accent px-4 py-3"}
              >
                <p
                  className="text-sm font-medium"
                  style={{ color: "var(--sg-on-surface)", fontFamily: "var(--sg-font-sans)" }}
                >
                  {emoji} {ins}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
