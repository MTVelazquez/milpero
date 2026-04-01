import { useDatosClimaInvernadero } from "@/hooks/useDatosIntegracion";
import { useHasIntegracion } from "@/hooks/useIntegraciones";
import { Skeleton } from "@/components/ui/skeleton";
import { Thermometer, Droplets, Wind, Sun } from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

interface Props {
  parcelaId?: string | null;
  integracionUsuarioId?: string | null;
}

export function ClimaInvernaderoBlock({
  parcelaId,
}: Props) {
  const navigate = useNavigate();
  const { connected } = useHasIntegracion("invernadero");
  const { ultimo, serie, isLoading } = useDatosClimaInvernadero(
    parcelaId ?? undefined
  );

  if (!connected) {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[120px] text-center gap-3 p-4">
        <Thermometer className="h-8 w-8 text-muted-foreground/30" />
        <p className="text-sm text-muted-foreground">
          Invernadero no conectado
        </p>
        <button
          onClick={() => navigate("/settings")}
          className="text-xs font-semibold px-4 py-2 rounded-full text-white"
          style={{ background: "#2e7d32" }}
        >
          Conectar IIVO/Hoogendorn
        </button>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="space-y-3 p-1">
        <div className="grid grid-cols-2 gap-3">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-16 rounded-lg" />
          ))}
        </div>
        <Skeleton className="h-20 rounded-lg" />
      </div>
    );
  }

  const val = ultimo?.valor;
  if (!val) {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[120px] text-center gap-2">
        <Thermometer className="h-8 w-8 text-muted-foreground/30" />
        <p className="text-sm text-muted-foreground">Sin datos recientes</p>
      </div>
    );
  }

  const metrics = [
    { icon: Thermometer, label: "Temp", value: val.temperatura, unit: "C", color: "#e65100" },
    { icon: Droplets, label: "Humedad", value: val.humedad, unit: "%", color: "#1565c0" },
    { icon: Wind, label: "CO2", value: val.co2, unit: "ppm", color: "#4a4a4a" },
    { icon: Sun, label: "Luz", value: val.luz, unit: "lux", color: "#f9a825" },
  ];

  // Sparkline data: format timestamps for tooltip
  const sparkData = serie.map((d) => ({
    t: new Date(d.timestamp).toLocaleTimeString("es-MX", {
      hour: "2-digit",
      minute: "2-digit",
    }),
    temp: d.temperatura,
    hum: d.humedad,
  }));

  return (
    <div className="flex flex-col gap-3 p-1 h-full">
      {/* Large temperature display */}
      <div className="flex items-baseline gap-1.5 px-1">
        <Thermometer className="h-4 w-4 shrink-0" style={{ color: "#e65100" }} />
        <span className="text-3xl font-serif font-bold text-[#1a1a1a]">
          {val.temperatura != null ? Number(val.temperatura).toFixed(1) : "---"}
        </span>
        <span className="text-sm text-muted-foreground">°C</span>
        <span className="ml-auto text-xs text-muted-foreground">
          {val.humedad != null ? `${Number(val.humedad).toFixed(0)}% HR` : ""}
        </span>
      </div>

      {/* Metric grid */}
      <div className="grid grid-cols-2 gap-2">
        {metrics.map(({ icon: Icon, label, value, unit, color }) => (
          <div
            key={label}
            className="rounded-lg p-2.5"
            style={{
              background: `${color}08`,
              border: `1px solid ${color}20`,
            }}
          >
            <div className="flex items-center gap-1.5 mb-0.5">
              <Icon className="h-3 w-3" style={{ color }} />
              <span className="text-[10px] font-medium" style={{ color: "#4a4a4a" }}>
                {label}
              </span>
            </div>
            <p className="text-lg font-serif font-bold text-[#1a1a1a]">
              {value != null ? Number(value).toFixed(1) : "---"}
              <span className="text-[10px] text-muted-foreground ml-0.5">{unit}</span>
            </p>
          </div>
        ))}
      </div>

      {/* Sparkline: temperature + humidity over last 24h */}
      {sparkData.length > 2 && (
        <div className="flex-1 min-h-[48px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={sparkData} margin={{ top: 2, right: 4, bottom: 0, left: -20 }}>
              <defs>
                <linearGradient id="tempGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#e65100" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#e65100" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="t" hide />
              <YAxis hide />
              <Tooltip
                contentStyle={{
                  borderRadius: 8,
                  border: "1px solid #e8f5e9",
                  fontSize: 11,
                  padding: "4px 8px",
                }}
              />
              <Area
                type="monotone"
                dataKey="temp"
                stroke="#e65100"
                fill="url(#tempGrad)"
                strokeWidth={1.5}
                dot={false}
                name="Temp (C)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
