import { useAnalisisSatelital } from "@/hooks/useAnalisisSatelital";
import { useParcelas } from "@/hooks/useParcelas";
import { Skeleton } from "@/components/ui/skeleton";
import { LineChart as LineChartIcon } from "lucide-react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from "recharts";

interface Props {
  parcelaId?: string | null;
}

const LINES = [
  { key: "NDVI", color: "#2e7d32" },
  { key: "NDMI", color: "#1565c0" },
  { key: "EVI", color: "#e65100" },
] as const;

export function GraficaTemporalBlock({ parcelaId }: Props) {
  const { parcelas } = useParcelas();
  const parcela = parcelaId
    ? parcelas.find((p) => p.id === parcelaId)
    : parcelas[0];

  const { analisis, isLoading } = useAnalisisSatelital(parcela?.id);

  if (isLoading) {
    return <Skeleton className="w-full h-[200px] rounded-lg" />;
  }

  if (!analisis || analisis.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[150px] text-center gap-2">
        <LineChartIcon className="h-8 w-8 text-muted-foreground/30" />
        <p className="text-sm text-muted-foreground">
          Sin datos historicos para graficar
        </p>
      </div>
    );
  }

  // Oldest → newest, format dates like "7 mar"
  const chartData = [...analisis]
    .reverse()
    .map((a) => ({
      fecha: new Date(a.fecha_captura).toLocaleDateString("es-MX", {
        day: "numeric",
        month: "short",
      }),
      NDVI: a.ndvi_promedio,
      NDMI: a.ndmi_promedio,
      EVI: a.evi_promedio,
    }));

  return (
    <div className="w-full h-full min-h-[200px]">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData} margin={{ top: 5, right: 10, bottom: 5, left: -10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e8f5e9" />
          <XAxis
            dataKey="fecha"
            tick={{ fontSize: 10, fill: "#4a4a4a" }}
            tickLine={false}
            axisLine={{ stroke: "#e8f5e9" }}
          />
          <YAxis
            domain={[0, 1]}
            tick={{ fontSize: 10, fill: "#4a4a4a" }}
            tickLine={false}
            axisLine={{ stroke: "#e8f5e9" }}
          />
          <Tooltip
            contentStyle={{
              borderRadius: 12,
              border: "1px solid #e8f5e9",
              fontSize: 12,
              boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
            }}
            formatter={(v: number) => v?.toFixed(3)}
          />
          <Legend
            iconType="line"
            wrapperStyle={{ fontSize: 11 }}
          />
          {LINES.map(({ key, color }) => (
            <Line
              key={key}
              type="monotone"
              dataKey={key}
              stroke={color}
              strokeWidth={2.5}
              dot={{ r: 4, fill: color, stroke: "#fff", strokeWidth: 2 }}
              activeDot={{ r: 6, fill: color, stroke: "#fff", strokeWidth: 2 }}
              connectNulls
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
