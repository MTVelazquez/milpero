interface Recomendacion {
  titulo: string;
  descripcion: string;
  prioridad: "alta" | "media" | "baja";
  icono: string;
}

interface Props {
  contenido: {
    recomendaciones?: Recomendacion[];
    titulo?: string;
  };
  progress?: number;
}

const PRIORIDAD_CONFIG: Record<string, { color: string; bg: string; label: string; border: string }> = {
  alta:  { color: "#c44536", bg: "rgba(196,69,54,0.06)", label: "Prioridad alta", border: "#c44536" },
  media: { color: "#d4973b", bg: "rgba(212,151,59,0.06)", label: "Prioridad media", border: "#d4973b" },
  baja:  { color: "#2d7a3f", bg: "rgba(45,122,63,0.06)", label: "Prioridad baja", border: "#2d7a3f" },
};

export function SeccionRecomendaciones({ contenido, progress = 1 }: Props) {
  const { recomendaciones, titulo } = contenido;

  if (!recomendaciones || recomendaciones.length === 0) {
    return (
      <div className="glass-panel p-6 text-center">
        <p className="text-sm" style={{ color: "var(--sg-on-surface-variant)" }}>
          No hay recomendaciones disponibles.
        </p>
      </div>
    );
  }

  const countAlta = recomendaciones.filter((r) => r.prioridad === "alta").length;

  return (
    <div className="max-w-6xl mx-auto">
      {/* Section label */}
      <div className="mb-2" style={{ fontFamily: "var(--sg-font-sans)" }}>
        <p
          className="text-xs font-semibold tracking-[0.2em] uppercase"
          style={{ color: "var(--sg-secondary)" }}
        >
          Plan de acción
        </p>
      </div>

      {/* Title */}
      <div className="mb-5">
        <h2
          className="text-3xl md:text-4xl font-bold tracking-tight"
          style={{ color: "var(--sg-primary)", fontFamily: "var(--sg-font-serif)" }}
        >
          {titulo || "¿Qué hacer?"}
        </h2>
        <p
          className="text-sm mt-1"
          style={{ color: "var(--sg-on-surface-variant)", fontFamily: "var(--sg-font-sans)" }}
        >
          {recomendaciones.length} acción{recomendaciones.length > 1 ? "es" : ""} basada{recomendaciones.length > 1 ? "s" : ""} en tus datos
        </p>
      </div>

      {/* Gold separator */}
      <div className="gold-accent-line mb-6" />

      {/* Summary */}
      {countAlta > 0 && (
        <div className="glass-panel-warning px-5 py-4 mb-5">
          <p
            className="text-sm font-medium"
            style={{ color: "var(--sg-on-surface)", fontFamily: "var(--sg-font-sans)" }}
          >
            {countAlta} acción{countAlta > 1 ? "es" : ""} de prioridad alta requiere{countAlta > 1 ? "n" : ""} atención inmediata.
          </p>
        </div>
      )}

      {/* Recommendation cards with timeline */}
      <div className="relative">
        {/* Vertical timeline connector */}
        {recomendaciones.length > 1 && (
          <div
            className="absolute hidden md:block"
            style={{
              left: 15,
              top: 32,
              bottom: 32,
              width: 2,
              background: "var(--sg-accent, #c8a96e)",
              opacity: 0.35,
              borderRadius: 1,
            }}
          />
        )}

        <div className="space-y-3">
          {recomendaciones.map((rec, i) => {
            const cfg = PRIORIDAD_CONFIG[rec.prioridad] ?? PRIORIDAD_CONFIG.baja;

            return (
              <div key={i} className="flex items-start gap-4">
                {/* Step circle */}
                <div
                  className="flex-shrink-0 hidden md:flex items-center justify-center rounded-full relative z-10"
                  style={{
                    width: 32,
                    height: 32,
                    background: "var(--sg-primary)",
                    color: "#fff",
                    fontSize: 13,
                    fontWeight: 700,
                    fontFamily: "var(--sg-font-mono)",
                  }}
                >
                  {i + 1}
                </div>

                {/* Card */}
                <div
                  className="glass-panel px-5 py-4 flex-1"
                  style={{
                    borderLeft: `3px solid ${cfg.border}`,
                    background: cfg.bg,
                  }}
                >
                  <div className="flex items-start gap-3">
                    {/* Mobile step number */}
                    <span
                      className="md:hidden flex-shrink-0 flex items-center justify-center rounded-full"
                      style={{
                        width: 24,
                        height: 24,
                        background: "var(--sg-primary)",
                        color: "#fff",
                        fontSize: 11,
                        fontWeight: 700,
                        fontFamily: "var(--sg-font-mono)",
                      }}
                    >
                      {i + 1}
                    </span>
                    <span className="text-2xl flex-shrink-0 mt-0.5">{rec.icono}</span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <p
                          className="text-base font-bold"
                          style={{ color: "var(--sg-primary)", fontFamily: "var(--sg-font-serif)" }}
                        >
                          {rec.titulo}
                        </p>
                        <span
                          className="text-[10px] font-semibold px-2 py-0.5 rounded-full flex-shrink-0"
                          style={{
                            background: cfg.bg,
                            color: cfg.color,
                            border: `1px solid ${cfg.color}30`,
                            fontFamily: "var(--sg-font-sans)",
                          }}
                        >
                          {cfg.label}
                        </span>
                      </div>
                      <p
                        className="text-sm leading-relaxed"
                        style={{ color: "var(--sg-on-surface-variant)", fontFamily: "var(--sg-font-sans)" }}
                      >
                        {rec.descripcion}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
