import { Leaf } from "lucide-react";

interface Props {
  contenido: {
    texto?: string;
    url?: string;
    estilo?: "boton" | "banner";
  };
  progress?: number;
}

export function SeccionCTA({ contenido, progress = 1 }: Props) {
  const { texto, url, estilo } = contenido;
  const label = texto || "Conoce mas";

  if (estilo === "banner") {
    return (
      <div
        className="rounded-2xl relative overflow-hidden"
        style={{
          opacity: 1,
        }}
      >
        {/* Dark background with gradient */}
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(135deg, #0f2b07 0%, #1a3a0a 40%, #0a1f00 100%)",
          }}
        />

        {/* Noise texture */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "14px 14px",
            opacity: 0.04,
          }}
        />

        {/* Content */}
        <div className="relative px-10 py-14 text-center">
          <p
            className="text-[11px] font-semibold tracking-[0.2em] uppercase mb-4"
            style={{
              color: "rgba(255,255,255,0.4)",
              fontFamily: "var(--sg-font-sans)",
            }}
          >
            SmartGrow Ecosystem
          </p>
          <p
            className="text-white text-2xl md:text-3xl font-bold mb-8 max-w-lg mx-auto"
            style={{
              fontFamily: "var(--sg-font-serif)",
            }}
          >
            {label}
          </p>
          {url && (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-white font-semibold text-sm px-8 py-3.5 rounded-xl
                         hover:scale-[1.03] transition-all"
              style={{
                color: "var(--sg-primary)",
                border: "1px solid rgba(200, 169, 110, 0.3)",
                boxShadow: "0 4px 16px rgba(0,0,0,0.1)",
                pointerEvents: "auto",
                fontFamily: "var(--sg-font-sans)",
              }}
            >
              Ir al enlace
            </a>
          )}
          <div className="mt-8 flex justify-center">
            <Leaf className="h-5 w-5 text-white/20 leaf-bounce" strokeWidth={1.5} />
          </div>
        </div>
      </div>
    );
  }

  // boton (default) — with ambient glow + powered by
  return (
    <div className="text-center py-4">
      {url ? (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block font-semibold text-sm px-8 py-3.5 rounded-xl text-white
                     hover:scale-[1.03] hover:shadow-lg hover:shadow-green-900/20 transition-all"
          style={{
            background: "var(--sg-secondary)",
            pointerEvents: "auto",
            fontFamily: "var(--sg-font-sans)",
            animation: "cta-glow 3s ease infinite",
          }}
        >
          {label}
        </a>
      ) : (
        <span
          className="inline-block font-semibold text-sm px-8 py-3.5 rounded-xl text-white"
          style={{
            background: "var(--sg-secondary)",
            fontFamily: "var(--sg-font-sans)",
            animation: "cta-glow 3s ease infinite",
          }}
        >
          {label}
        </span>
      )}
      <p
        className="mt-3 text-[10px] tracking-[0.15em] uppercase"
        style={{ color: "var(--sg-on-surface-variant)", opacity: 0.5, fontFamily: "var(--sg-font-sans)" }}
      >
        powered by SmartGrow
      </p>
    </div>
  );
}
