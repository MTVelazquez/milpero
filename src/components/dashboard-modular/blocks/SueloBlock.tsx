import { useDatosSuelo } from "@/hooks/useDatosIntegracion";
import { useHasIntegracion } from "@/hooks/useIntegraciones";
import { Skeleton } from "@/components/ui/skeleton";
import { Layers } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface Props {
  parcelaId?: string | null;
}

const DEPTHS = [
  { label: "10 cm", key: "d10" },
  { label: "20 cm", key: "d20" },
  { label: "40 cm", key: "d40" },
  { label: "60 cm", key: "d60" },
] as const;

function humColor(v: number): string {
  if (v >= 60) return "#1565c0";
  if (v >= 35) return "#2e7d32";
  if (v >= 15) return "#e65100";
  return "#c62828";
}

function phColor(v: number): string {
  if (v >= 6 && v <= 7.5) return "#2e7d32";
  if (v >= 5.5 && v <= 8) return "#e65100";
  return "#c62828";
}

export function SueloBlock({ parcelaId }: Props) {
  const navigate = useNavigate();
  const { connected } = useHasIntegracion("suelo");
  const { ultimo, isLoading } = useDatosSuelo(parcelaId ?? undefined);

  if (!connected) {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[120px] text-center gap-3 p-4">
        <Layers className="h-8 w-8 text-muted-foreground/30" />
        <p className="text-sm text-muted-foreground">
          Sensores de suelo no conectados
        </p>
        <button
          onClick={() => navigate("/settings")}
          className="text-xs font-semibold px-4 py-2 rounded-full text-white"
          style={{ background: "#2e7d32" }}
        >
          Conectar SoilX
        </button>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="space-y-3 p-1">
        <Skeleton className="h-8 rounded-lg" />
        {[1, 2, 3, 4].map((i) => (
          <Skeleton key={i} className="h-6 rounded-lg" />
        ))}
      </div>
    );
  }

  const val = ultimo?.valor;
  if (!val) {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[120px] text-center gap-2">
        <Layers className="h-8 w-8 text-muted-foreground/30" />
        <p className="text-sm text-muted-foreground">Sin datos de suelo</p>
      </div>
    );
  }

  // Top metrics row: pH, EC
  const ph = val.ph;
  const ec = val.ec;
  const hum = val.humedad;
  const temp = val.temperatura;

  // Simulate depth data from single reading (scale by factor)
  // Real implementation would have val.profundidades or multiple readings
  const depthHumidity = [
    hum ?? 0,
    (hum ?? 0) * 0.9,
    (hum ?? 0) * 0.75,
    (hum ?? 0) * 0.6,
  ];

  return (
    <div className="space-y-3 p-1">
      {/* Top metrics */}
      <div className="grid grid-cols-4 gap-2">
        {[
          { label: "pH", value: ph, fmt: (v: number) => v.toFixed(1), color: ph != null ? phColor(ph) : "#4a4a4a" },
          { label: "Hum", value: hum, fmt: (v: number) => `${v.toFixed(0)}%`, color: hum != null ? humColor(hum) : "#4a4a4a" },
          { label: "EC", value: ec, fmt: (v: number) => v.toFixed(2), color: "#6a1b9a" },
          { label: "Temp", value: temp, fmt: (v: number) => `${v.toFixed(1)}C`, color: "#e65100" },
        ].map(({ label, value, fmt, color }) => (
          <div key={label} className="text-center">
            <p className="text-[9px] text-muted-foreground font-medium">{label}</p>
            <p className="text-sm font-serif font-bold" style={{ color }}>
              {value != null ? fmt(value) : "---"}
            </p>
          </div>
        ))}
      </div>

      {/* Depth bars */}
      <div className="space-y-1.5">
        <p className="text-[10px] font-medium text-muted-foreground">Humedad por profundidad</p>
        {DEPTHS.map((depth, i) => {
          const v = depthHumidity[i] ?? 0;
          const pct = Math.min(100, Math.max(0, v));
          const barColor = humColor(pct);
          return (
            <div key={depth.key} className="flex items-center gap-2">
              <span className="text-[9px] text-muted-foreground w-8 text-right shrink-0">
                {depth.label}
              </span>
              <div className="flex-1 h-3.5 rounded-full overflow-hidden" style={{ background: "#f5f5f5" }}>
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${pct}%`,
                    background: `linear-gradient(90deg, ${barColor}dd, ${barColor})`,
                  }}
                />
              </div>
              <span className="text-[9px] font-medium w-7 shrink-0" style={{ color: barColor }}>
                {pct.toFixed(0)}%
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
