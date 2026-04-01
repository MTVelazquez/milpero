import { useDatosProduccionLeche } from "@/hooks/useDatosIntegracion";
import { useHasIntegracion } from "@/hooks/useIntegraciones";
import { Skeleton } from "@/components/ui/skeleton";
import { Milk, TrendingUp, TrendingDown } from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

interface Props {
  parcelaId?: string | null;
  integracionUsuarioId?: string | null;
}

export function ProduccionLecheBlock({ parcelaId }: Props) {
  const navigate = useNavigate();
  const { connected } = useHasIntegracion("establo");
  const { hoy, serie, isLoading } = useDatosProduccionLeche(
    parcelaId ?? undefined
  );

  if (!connected) {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[120px] text-center gap-3 p-4">
        <Milk className="h-8 w-8 text-muted-foreground/30" />
        <p className="text-sm text-muted-foreground">
          Robot de ordena no conectado
        </p>
        <button
          onClick={() => navigate("/settings")}
          className="text-xs font-semibold px-4 py-2 rounded-full text-white"
          style={{ background: "#2e7d32" }}
        >
          Conectar DeLaval
        </button>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="space-y-3 p-1">
        <Skeleton className="h-14 rounded-lg" />
        <Skeleton className="h-[140px] rounded-lg" />
      </div>
    );
  }

  if (!hoy && serie.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[120px] text-center gap-2">
        <Milk className="h-8 w-8 text-muted-foreground/30" />
        <p className="text-sm text-muted-foreground">Sin datos de produccion</p>
      </div>
    );
  }

  const litrosHoy = hoy?.valor.litros ?? 0;
  const promedioVaca = hoy?.valor.promedio_vaca ?? null;
  const vacas = hoy?.valor.vacas_ordenadas ?? null;

  // % change vs yesterday
  const ayer = serie.length >= 2 ? serie[serie.length - 2] : null;
  const litrosAyer = ayer?.litros ?? 0;
  const pctChange =
    litrosAyer > 0
      ? ((litrosHoy - litrosAyer) / litrosAyer) * 100
      : null;

  // Chart data: last 14 entries
  const chartData = serie.slice(-14).map((d) => ({
    dia: new Date(d.timestamp).toLocaleDateString("es-MX", {
      day: "2-digit",
      month: "short",
    }),
    litros: d.litros ?? 0,
  }));

  return (
    <div className="flex flex-col gap-3 p-1 h-full">
      {/* Header: total + badge */}
      <div className="flex items-baseline gap-2 px-1">
        <span className="text-3xl font-serif font-bold text-[#1a1a1a]">
          {litrosHoy.toFixed(0)}
        </span>
        <span className="text-sm text-muted-foreground">litros hoy</span>

        {pctChange != null && (
          <span
            className="ml-auto flex items-center gap-0.5 text-xs font-semibold px-2 py-0.5 rounded-full"
            style={{
              background: pctChange >= 0 ? "#e8f5e9" : "#fbe9e7",
              color: pctChange >= 0 ? "#2e7d32" : "#c62828",
            }}
          >
            {pctChange >= 0 ? (
              <TrendingUp className="h-3 w-3" />
            ) : (
              <TrendingDown className="h-3 w-3" />
            )}
            {pctChange >= 0 ? "+" : ""}
            {pctChange.toFixed(1)}%
          </span>
        )}
      </div>

      {/* Sub-metrics */}
      {(promedioVaca != null || vacas != null) && (
        <div className="flex gap-4 px-1 text-[11px] text-muted-foreground">
          {promedioVaca != null && (
            <span>Promedio/vaca: <strong className="text-[#1a1a1a]">{Number(promedioVaca).toFixed(1)} L</strong></span>
          )}
          {vacas != null && (
            <span>Vacas: <strong className="text-[#1a1a1a]">{vacas}</strong></span>
          )}
        </div>
      )}

      {/* Bar chart: last 14 days */}
      {chartData.length > 0 && (
        <div className="w-full flex-1 min-h-[100px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              margin={{ top: 5, right: 10, bottom: 5, left: -10 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#e8f5e9" />
              <XAxis
                dataKey="dia"
                tick={{ fontSize: 10, fill: "#4a4a4a" }}
                tickLine={false}
                axisLine={{ stroke: "#e8f5e9" }}
              />
              <YAxis
                tick={{ fontSize: 10, fill: "#4a4a4a" }}
                tickLine={false}
                axisLine={{ stroke: "#e8f5e9" }}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: 12,
                  border: "1px solid #e8f5e9",
                  fontSize: 12,
                }}
              />
              <Bar dataKey="litros" fill="#2e7d32" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
