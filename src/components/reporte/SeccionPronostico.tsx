import { useMemo } from "react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend, Area, ComposedChart, Bar,
} from "recharts";
import { TrendingUp, TrendingDown, Activity } from "lucide-react";

interface MonthlyBand {
  month: string;
  ndviMin: number;
  ndviMax: number;
  ndviAvg: number;
  tempMedia?: number | null;
  precipAcum?: number | null;
}

interface Props {
  contenido: {
    datos?: MonthlyBand[];
    titulo?: string;
    climaDisponible?: boolean;
  };
  progress?: number;
}

const MONTH_LABELS: Record<string, string> = {
  "01": "Ene", "02": "Feb", "03": "Mar", "04": "Abr",
  "05": "May", "06": "Jun", "07": "Jul", "08": "Ago",
  "09": "Sep", "10": "Oct", "11": "Nov", "12": "Dic",
};

function formatMonth(m: string): string {
  const parts = m.split("-");
  if (parts.length < 2) return m;
  return `${MONTH_LABELS[parts[1]] ?? parts[1]} ${parts[0].slice(2)}`;
}

function computeInsights(datos: MonthlyBand[]) {
  if (datos.length === 0) return { texts: [] as string[], best: null as MonthlyBand | null, worst: null as MonthlyBand | null, spread: 0 };

  const best = datos.reduce((a, b) => (a.ndviAvg > b.ndviAvg ? a : b));
  const worst = datos.reduce((a, b) => (a.ndviAvg < b.ndviAvg ? a : b));
  const spread = best.ndviAvg - worst.ndviAvg;

  const texts: string[] = [];
  texts.push(`Mejor mes: ${formatMonth(best.month)} (NDVI ${best.ndviAvg.toFixed(3)})`);
  texts.push(`Mes mas bajo: ${formatMonth(worst.month)} (NDVI ${worst.ndviAvg.toFixed(3)})`);

  if (spread < 0.1) texts.push("Variacion estacional baja — cultivo estable");
  else if (spread < 0.2) texts.push("Variacion estacional moderada");
  else texts.push("Alta variacion estacional — revisar ciclos de riego");

  return { texts, best, worst, spread };
}

export function SeccionPronostico({ contenido, progress = 1 }: Props) {
  const { datos, titulo, climaDisponible } = contenido;
  const insights = useMemo(() => computeInsights(datos ?? []), [datos]);

  if (!datos || datos.length === 0) {
    return (
      <div className="glass-panel p-6 text-center">
        <p className="text-sm" style={{ color: "var(--sg-on-surface-variant)" }}>
          Se necesitan al menos 6 meses de datos para el pronóstico estacional.
        </p>
      </div>
    );
  }

  const chartData = datos.map((d) => ({
    ...d,
    monthLabel: formatMonth(d.month),
  }));

  const hasClima = climaDisponible && datos.some((d) => d.tempMedia != null);

  return (
    <div className="max-w-6xl mx-auto">
      {/* Section label */}
      <div className="mb-2" style={{ fontFamily: "var(--sg-font-sans)" }}>
        <p
          className="text-xs font-semibold tracking-[0.2em] uppercase"
          style={{ color: "var(--sg-secondary)" }}
        >
          Estacionalidad
        </p>
      </div>

      {/* Title */}
      <div className="mb-5">
        <h2
          className="text-3xl md:text-4xl font-bold tracking-tight"
          style={{ color: "var(--sg-primary)", fontFamily: "var(--sg-font-serif)" }}
        >
          {titulo || "¿Qué esperar?"}
        </h2>
        <p
          className="text-sm mt-1"
          style={{ color: "var(--sg-on-surface-variant)", fontFamily: "var(--sg-font-sans)" }}
        >
          Patrón estacional basado en {datos.length} meses de datos satelitales
          {hasClima ? " y clima NASA POWER" : ""}
        </p>
      </div>

      {/* ── Summary stat cards ─────────────────────────── */}
      {insights.best && insights.worst && (
        <div className="grid grid-cols-3 gap-3 mb-5">
          <div className="glass-panel-accent px-4 py-3 flex items-center gap-3">
            <TrendingUp className="h-5 w-5 flex-shrink-0" style={{ color: "#2d7a3f" }} />
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: "var(--sg-on-surface-variant)", fontFamily: "var(--sg-font-sans)" }}>
                Mejor mes
              </p>
              <p className="text-sm font-bold sg-mono" style={{ color: "#2d7a3f" }}>
                {formatMonth(insights.best.month)}
              </p>
              <p className="text-[11px] sg-mono" style={{ color: "var(--sg-on-surface-variant)" }}>
                {insights.best.ndviAvg.toFixed(3)}
              </p>
            </div>
          </div>

          <div className="glass-panel-warning px-4 py-3 flex items-center gap-3">
            <TrendingDown className="h-5 w-5 flex-shrink-0" style={{ color: "#c44536" }} />
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: "var(--sg-on-surface-variant)", fontFamily: "var(--sg-font-sans)" }}>
                Peor mes
              </p>
              <p className="text-sm font-bold sg-mono" style={{ color: "#c44536" }}>
                {formatMonth(insights.worst.month)}
              </p>
              <p className="text-[11px] sg-mono" style={{ color: "var(--sg-on-surface-variant)" }}>
                {insights.worst.ndviAvg.toFixed(3)}
              </p>
            </div>
          </div>

          <div className="glass-panel px-4 py-3 flex items-center gap-3">
            <Activity className="h-5 w-5 flex-shrink-0" style={{ color: "var(--sg-accent)" }} />
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: "var(--sg-on-surface-variant)", fontFamily: "var(--sg-font-sans)" }}>
                Variación
              </p>
              <p className="text-sm font-bold sg-mono" style={{ color: "var(--sg-on-surface)" }}>
                {insights.spread.toFixed(3)}
              </p>
              <p className="text-[11px]" style={{ color: "var(--sg-on-surface-variant)", fontFamily: "var(--sg-font-sans)" }}>
                {insights.spread < 0.1 ? "Baja" : insights.spread < 0.2 ? "Moderada" : "Alta"}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* NDVI Band Chart */}
      <div
        className="glass-panel-elevated p-5"
        style={{ pointerEvents: "auto" }}
      >
        <p
          className="text-xs font-semibold uppercase tracking-wider mb-3"
          style={{ color: "var(--sg-on-surface-variant)", fontFamily: "var(--sg-font-sans)" }}
        >
          Banda NDVI mensual (min — max)
        </p>
        <div style={{ height: "clamp(220px, 35vh, 400px)" }}>
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={chartData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" />
              <XAxis
                dataKey="monthLabel"
                tick={{ fontSize: 11, fill: "#888", fontFamily: "var(--sg-font-sans)" }}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: "#888", fontFamily: "var(--sg-font-sans)" }}
                tickLine={false}
                domain={[0, 1]}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: 12,
                  border: "1px solid rgba(0,0,0,0.08)",
                  fontSize: 12,
                  fontFamily: "var(--sg-font-sans)",
                  background: "rgba(255,255,255,0.9)",
                  backdropFilter: "blur(8px)",
                }}
                formatter={(value: number, name: string) => {
                  const labels: Record<string, string> = {
                    ndviMin: "NDVI Mín",
                    ndviMax: "NDVI Máx",
                    ndviAvg: "NDVI Prom",
                  };
                  return [value.toFixed(3), labels[name] ?? name];
                }}
              />
              <Legend iconSize={8} wrapperStyle={{ fontSize: 12, fontFamily: "var(--sg-font-sans)" }} />
              <Area
                type="monotone"
                dataKey="ndviMin"
                stackId="band"
                fill="transparent"
                stroke="transparent"
                name="NDVI Mín"
                isAnimationActive={false}
              />
              <Area
                type="monotone"
                dataKey="ndviMax"
                stackId="band"
                fill="rgba(45,122,63,0.12)"
                stroke="rgba(45,122,63,0.3)"
                name="NDVI Máx"
                isAnimationActive={false}
              />
              <Line
                type="monotone"
                dataKey="ndviAvg"
                stroke="#006d35"
                strokeWidth={2.5}
                dot={{ r: 4, fill: "#006d35" }}
                name="NDVI Prom"
                isAnimationActive={false}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Climate overlay chart */}
      {hasClima && (
        <div
          className="glass-panel-elevated p-5 mt-4"
          style={{ pointerEvents: "auto" }}
        >
          <p
            className="text-xs font-semibold uppercase tracking-wider mb-3"
            style={{ color: "var(--sg-on-surface-variant)", fontFamily: "var(--sg-font-sans)" }}
          >
            Clima histórico (NASA POWER)
          </p>
          <div style={{ height: "clamp(220px, 35vh, 400px)" }}>
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={chartData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" />
                <XAxis
                  dataKey="monthLabel"
                  tick={{ fontSize: 11, fill: "#888", fontFamily: "var(--sg-font-sans)" }}
                  tickLine={false}
                />
                <YAxis
                  yAxisId="temp"
                  tick={{ fontSize: 11, fill: "#e65100", fontFamily: "var(--sg-font-sans)" }}
                  tickLine={false}
                  orientation="left"
                  unit="°C"
                />
                <YAxis
                  yAxisId="precip"
                  tick={{ fontSize: 11, fill: "#1565c0", fontFamily: "var(--sg-font-sans)" }}
                  tickLine={false}
                  orientation="right"
                  unit="mm"
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: 12,
                    border: "1px solid rgba(0,0,0,0.08)",
                    fontSize: 12,
                    fontFamily: "var(--sg-font-sans)",
                    background: "rgba(255,255,255,0.9)",
                    backdropFilter: "blur(8px)",
                  }}
                  formatter={(value: number, name: string) => {
                    if (name === "Temp. media") return [`${value.toFixed(1)}°C`, name];
                    if (name === "Precip. acum.") return [`${value.toFixed(0)} mm`, name];
                    return [value, name];
                  }}
                />
                <Legend iconSize={8} wrapperStyle={{ fontSize: 12, fontFamily: "var(--sg-font-sans)" }} />
                <Line
                  yAxisId="temp"
                  type="monotone"
                  dataKey="tempMedia"
                  stroke="#e65100"
                  strokeWidth={2}
                  dot={{ r: 3 }}
                  name="Temp. media"
                  connectNulls
                  isAnimationActive={false}
                />
                <Bar
                  yAxisId="precip"
                  dataKey="precipAcum"
                  fill="rgba(21,101,192,0.3)"
                  stroke="#1565c0"
                  name="Precip. acum."
                  isAnimationActive={false}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Insights */}
      {insights.texts.length > 0 && (
        <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-3">
          {insights.texts.map((ins, i) => (
            <div key={i} className="glass-panel-accent px-4 py-3">
              <p
                className="text-sm font-medium"
                style={{ color: "var(--sg-on-surface)", fontFamily: "var(--sg-font-sans)" }}
              >
                {ins}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
