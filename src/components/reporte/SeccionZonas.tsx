interface ZonaTendencia {
  nombre: string;
  ndviActual: number;
  tendencia: "mejorando" | "estable" | "empeorando";
  estado: "saludable" | "atencion" | "critico";
  delta: number;
}

interface Props {
  contenido: {
    zonas?: ZonaTendencia[];
    titulo?: string;
  };
  progress?: number;
}

const ESTADO_CONFIG: Record<string, { color: string; bg: string; label: string }> = {
  saludable: { color: "#2d7a3f", bg: "rgba(45,122,63,0.08)", label: "Saludable" },
  atencion:  { color: "#d4973b", bg: "rgba(212,151,59,0.08)", label: "Atención" },
  critico:   { color: "#c44536", bg: "rgba(196,69,54,0.08)", label: "Crítico" },
};

const TENDENCIA_ICON: Record<string, string> = {
  mejorando: "↑",
  estable: "→",
  empeorando: "↓",
};

const TENDENCIA_LABEL: Record<string, string> = {
  mejorando: "Mejorando",
  estable: "Estable",
  empeorando: "Empeorando",
};

export function SeccionZonas({ contenido, progress = 1 }: Props) {
  const { zonas, titulo } = contenido;

  if (!zonas || zonas.length === 0) {
    return (
      <div className="glass-panel p-6 text-center">
        <p className="text-sm" style={{ color: "var(--sg-on-surface-variant)" }}>
          Sin datos de zonas disponibles.
        </p>
      </div>
    );
  }

  // Count problems
  const problemas = zonas.filter((z) => z.estado !== "saludable").length;

  // Sort by NDVI descending for rank
  const ranked = [...zonas]
    .map((z, originalIdx) => ({ ...z, originalIdx }))
    .sort((a, b) => b.ndviActual - a.ndviActual);
  const rankMap = new Map<number, number>();
  ranked.forEach((z, i) => rankMap.set(z.originalIdx, i + 1));

  return (
    <div>
      {/* Section label */}
      <div className="mb-2" style={{ fontFamily: "var(--sg-font-sans)" }}>
        <p
          className="text-[11px] font-semibold tracking-[0.2em] uppercase"
          style={{ color: "var(--sg-secondary)" }}
        >
          Diagnóstico zonal
        </p>
      </div>

      {/* Title */}
      <div className="mb-5">
        <h2
          className="text-3xl md:text-4xl font-bold tracking-tight"
          style={{ color: "var(--sg-primary)", fontFamily: "var(--sg-font-serif)" }}
        >
          {titulo || "¿Dónde poner atención?"}
        </h2>
        <p
          className="text-sm mt-1"
          style={{ color: "var(--sg-on-surface-variant)", fontFamily: "var(--sg-font-sans)" }}
        >
          Comparación de tendencias entre zonas de tu parcela
        </p>
      </div>

      {/* Gold separator */}
      <div className="gold-accent-line mb-6" />

      {/* Summary banner */}
      <div
        className={problemas > 0 ? "glass-panel-warning px-5 py-4 mb-5" : "glass-panel-accent px-5 py-4 mb-5"}
      >
        <p
          className="text-sm font-medium"
          style={{ color: "var(--sg-on-surface)", fontFamily: "var(--sg-font-sans)" }}
        >
          {problemas === 0
            ? "Todas las zonas se encuentran en buen estado."
            : `${problemas} zona${problemas > 1 ? "s" : ""} requiere${problemas > 1 ? "n" : ""} atención.`}
        </p>
      </div>

      {/* Zone cards — responsive grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {zonas.map((zona, idx) => {
          const cfg = ESTADO_CONFIG[zona.estado] ?? ESTADO_CONFIG.atencion;
          const rank = rankMap.get(idx) ?? idx + 1;

          return (
            <div
              key={zona.nombre}
              className="glass-panel px-4 py-5 flex flex-col items-center text-center relative"
              style={{
                borderLeft: `3px solid ${cfg.color}`,
              }}
            >
              {/* Rank indicator */}
              <span
                className="absolute top-2 right-3 text-[10px] font-bold sg-mono"
                style={{ color: "var(--sg-on-surface-variant)", opacity: 0.5 }}
              >
                #{rank}
              </span>

              {/* Zone name */}
              <p
                className="text-[11px] font-semibold tracking-[0.1em] uppercase mb-2"
                style={{ color: "var(--sg-on-surface-variant)", fontFamily: "var(--sg-font-sans)" }}
              >
                {zona.nombre}
              </p>

              {/* NDVI value */}
              <p
                className="text-2xl font-bold sg-mono mb-1"
                style={{ color: cfg.color }}
              >
                {zona.ndviActual.toFixed(3)}
              </p>

              {/* Mini NDVI bar */}
              <div
                className="w-full rounded-full overflow-hidden mb-2"
                style={{ height: 4, background: "rgba(0,0,0,0.06)" }}
              >
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${Math.min(zona.ndviActual, 1) * 100}%`,
                    background: `linear-gradient(90deg, ${cfg.color}, ${cfg.color}bb)`,
                  }}
                />
              </div>

              {/* Estado badge */}
              <span
                className="inline-block text-[10px] font-semibold px-2 py-0.5 rounded-full mb-2"
                style={{
                  background: cfg.bg,
                  color: cfg.color,
                  fontFamily: "var(--sg-font-sans)",
                }}
              >
                {cfg.label}
              </span>

              {/* Trend */}
              <p
                className="text-xs font-medium"
                style={{
                  color: zona.tendencia === "mejorando" ? "#2d7a3f"
                    : zona.tendencia === "empeorando" ? "#c44536"
                    : "var(--sg-on-surface-variant)",
                  fontFamily: "var(--sg-font-sans)",
                }}
              >
                {TENDENCIA_ICON[zona.tendencia]} {TENDENCIA_LABEL[zona.tendencia]}
                {zona.delta !== 0 && (
                  <span className="ml-1 opacity-70">
                    ({zona.delta > 0 ? "+" : ""}{zona.delta.toFixed(3)})
                  </span>
                )}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
