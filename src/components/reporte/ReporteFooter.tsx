import { Leaf, Satellite, BarChart3 } from "lucide-react";

interface Props {
  fecha?: string;
  progress?: number;
}

export function ReporteFooter({ fecha, progress = 1 }: Props) {
  return (
    <footer className="pb-10 pt-4 text-center space-y-5">
      {/* Gold accent separator */}
      <div className="flex justify-center">
        <div
          style={{
            width: 80,
            height: 2,
            background: "linear-gradient(90deg, transparent, var(--sg-accent), transparent)",
            borderRadius: 1,
          }}
        />
      </div>

      {/* Data source icons */}
      <div className="flex items-center justify-center gap-6">
        <div className="flex flex-col items-center gap-1">
          <Satellite className="h-4 w-4" strokeWidth={1.5} style={{ color: "var(--sg-on-surface-variant)", opacity: 0.5 }} />
          <span className="text-[9px] uppercase tracking-wider" style={{ color: "var(--sg-on-surface-variant)", opacity: 0.5, fontFamily: "var(--sg-font-sans)" }}>
            Sentinel-2
          </span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <BarChart3 className="h-4 w-4" strokeWidth={1.5} style={{ color: "var(--sg-on-surface-variant)", opacity: 0.5 }} />
          <span className="text-[9px] uppercase tracking-wider" style={{ color: "var(--sg-on-surface-variant)", opacity: 0.5, fontFamily: "var(--sg-font-sans)" }}>
            Analytics
          </span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <Leaf className="h-4 w-4" strokeWidth={1.5} style={{ color: "var(--sg-on-surface-variant)", opacity: 0.5 }} />
          <span className="text-[9px] uppercase tracking-wider" style={{ color: "var(--sg-on-surface-variant)", opacity: 0.5, fontFamily: "var(--sg-font-sans)" }}>
            Agro AI
          </span>
        </div>
      </div>

      {/* Brand */}
      <div className="flex items-center justify-center gap-2">
        <Leaf className="h-4 w-4 leaf-bounce" strokeWidth={1.5} style={{ color: "var(--sg-secondary)" }} />
        <span
          className="text-sm font-semibold"
          style={{ color: "var(--sg-secondary)", fontFamily: "var(--sg-font-sans)" }}
        >
          SmartGrow Ecosystem
        </span>
      </div>

      {/* Summary text */}
      <p
        className="text-xs max-w-md mx-auto"
        style={{ color: "var(--sg-on-surface-variant)", fontFamily: "var(--sg-font-sans)" }}
      >
        Memoria generada automáticamente con datos satelitales, análisis multiespectral e inteligencia artificial agronómica.
        {fecha ? ` Reporte del ${fecha}.` : ""}
      </p>
    </footer>
  );
}
