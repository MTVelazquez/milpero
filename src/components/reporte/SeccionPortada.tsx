import { useMemo } from "react";
import { ChevronDown } from "lucide-react";

// ── Fourier landscape engine ─────────────────────────────────

interface FourierTerm { amplitude: number; frequency: number; phase: number }

interface TerrainLayer { baseY: number; fill: string; terms: FourierTerm[] }

export interface LandscapeTemplate {
  key: string;
  label: string;
  sky: Array<{ offset: string; color: string }>;
  sun: { cx: number; cy: number; color: string; glowColor: string; glowEnd: string; show: boolean };
  terrain: TerrainLayer[];
  cropColor: string;
  hazeColor: string;
  filter: string;
  /** Extra SVG elements (stars, lightning, etc.) */
  extras?: (uid: string) => React.ReactNode;
}

function fourierY(x: number, terms: FourierTerm[]): number {
  return terms.reduce((s, t) => s + t.amplitude * Math.sin(t.frequency * x + t.phase), 0);
}

function terrainPath(w: number, baseY: number, terms: FourierTerm[], steps = 200): string {
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const x = (i / steps) * w;
    pts.push(`${x.toFixed(1)},${(baseY + fourierY(x * 0.01, terms)).toFixed(1)}`);
  }
  return `M0,${w} L${pts.join(" L")} L${w},${w} Z`;
}

// ── 5 landscape templates ────────────────────────────────────

export const LANDSCAPE_TEMPLATES: LandscapeTemplate[] = [
  // 1) Atardecer dorado
  {
    key: "sunset",
    label: "Atardecer dorado",
    sky: [
      { offset: "0%", color: "#0a1628" }, { offset: "15%", color: "#1a1040" },
      { offset: "30%", color: "#3d1a4a" }, { offset: "48%", color: "#8b3a2a" },
      { offset: "60%", color: "#c75b1e" }, { offset: "72%", color: "#e8922a" },
      { offset: "82%", color: "#f0b840" }, { offset: "92%", color: "#f8d878" },
      { offset: "100%", color: "#fae8a0" },
    ],
    sun: { cx: 660, cy: 375, color: "#fde68a", glowColor: "#fff8e0", glowEnd: "#c75b1e", show: true },
    terrain: [
      { baseY: 340, fill: "rgba(80,50,30,0.35)", terms: [{ amplitude: 30, frequency: 0.8, phase: 1.2 }, { amplitude: 15, frequency: 1.7, phase: 3.8 }, { amplitude: 8, frequency: 3.2, phase: 0.5 }] },
      { baseY: 390, fill: "rgba(30,60,15,0.5)", terms: [{ amplitude: 25, frequency: 1.2, phase: 2.1 }, { amplitude: 12, frequency: 2.5, phase: 4.5 }, { amplitude: 6, frequency: 4.1, phase: 1.0 }] },
      { baseY: 430, fill: "rgba(15,40,8,0.6)", terms: [{ amplitude: 20, frequency: 1.5, phase: 0.8 }, { amplitude: 10, frequency: 3.0, phase: 3.2 }, { amplitude: 5, frequency: 5.5, phase: 5.1 }] },
      { baseY: 470, fill: "rgba(8,25,4,0.75)", terms: [{ amplitude: 8, frequency: 2.0, phase: 1.5 }, { amplitude: 4, frequency: 4.5, phase: 3.9 }] },
    ],
    cropColor: "rgba(160,180,120,1)", hazeColor: "rgba(200,140,60,0.08)", filter: "saturate(1.1)",
  },
  // 2) Amanecer verde
  {
    key: "dawn",
    label: "Amanecer verde",
    sky: [
      { offset: "0%", color: "#0d1b2a" }, { offset: "20%", color: "#1b3a4b" },
      { offset: "40%", color: "#3a6b5e" }, { offset: "55%", color: "#6b9e7a" },
      { offset: "70%", color: "#a8d5a0" }, { offset: "82%", color: "#d4eac8" },
      { offset: "92%", color: "#eef6e8" }, { offset: "100%", color: "#f8fcf5" },
    ],
    sun: { cx: 300, cy: 380, color: "#e8f5d0", glowColor: "#f0fce0", glowEnd: "#6b9e7a", show: true },
    terrain: [
      { baseY: 350, fill: "rgba(40,80,50,0.3)", terms: [{ amplitude: 35, frequency: 0.6, phase: 0.3 }, { amplitude: 18, frequency: 1.4, phase: 2.7 }, { amplitude: 9, frequency: 2.8, phase: 5.0 }] },
      { baseY: 395, fill: "rgba(25,65,30,0.45)", terms: [{ amplitude: 22, frequency: 1.0, phase: 1.6 }, { amplitude: 11, frequency: 2.2, phase: 4.0 }, { amplitude: 5, frequency: 4.8, phase: 0.8 }] },
      { baseY: 435, fill: "rgba(15,50,20,0.6)", terms: [{ amplitude: 18, frequency: 1.3, phase: 3.5 }, { amplitude: 8, frequency: 3.1, phase: 1.2 }, { amplitude: 4, frequency: 6.0, phase: 4.5 }] },
      { baseY: 475, fill: "rgba(10,35,12,0.75)", terms: [{ amplitude: 6, frequency: 2.2, phase: 2.0 }, { amplitude: 3, frequency: 5.0, phase: 4.8 }] },
    ],
    cropColor: "rgba(100,160,80,1)", hazeColor: "rgba(160,200,150,0.1)", filter: "saturate(1.15) brightness(1.05)",
  },
  // 3) Noche estrellada
  {
    key: "night",
    label: "Noche estrellada",
    sky: [
      { offset: "0%", color: "#020810" }, { offset: "25%", color: "#0a1628" },
      { offset: "50%", color: "#121e3a" }, { offset: "70%", color: "#1a2848" },
      { offset: "85%", color: "#1e3050" }, { offset: "100%", color: "#243858" },
    ],
    sun: { cx: 900, cy: 160, color: "#e8e0d0", glowColor: "#e8e8f0", glowEnd: "#1a2848", show: true },
    terrain: [
      { baseY: 360, fill: "rgba(15,25,40,0.5)", terms: [{ amplitude: 28, frequency: 0.7, phase: 4.2 }, { amplitude: 14, frequency: 1.5, phase: 1.8 }, { amplitude: 7, frequency: 3.5, phase: 0.3 }] },
      { baseY: 405, fill: "rgba(10,20,35,0.6)", terms: [{ amplitude: 22, frequency: 1.1, phase: 2.5 }, { amplitude: 10, frequency: 2.8, phase: 5.2 }, { amplitude: 5, frequency: 5.0, phase: 1.7 }] },
      { baseY: 445, fill: "rgba(8,15,28,0.7)", terms: [{ amplitude: 16, frequency: 1.4, phase: 0.6 }, { amplitude: 8, frequency: 3.2, phase: 3.8 }, { amplitude: 3, frequency: 6.5, phase: 2.1 }] },
      { baseY: 480, fill: "rgba(5,10,20,0.85)", terms: [{ amplitude: 5, frequency: 2.5, phase: 4.0 }, { amplitude: 3, frequency: 5.2, phase: 1.3 }] },
    ],
    cropColor: "rgba(60,80,120,1)", hazeColor: "rgba(40,60,100,0.05)", filter: "saturate(0.9) brightness(0.95)",
    extras: (uid) => {
      const stars: React.ReactNode[] = [];
      for (let i = 0; i < 60; i++) {
        const sx = (Math.sin(i * 127.1 + 311.7) * 0.5 + 0.5) * 1200;
        const sy = (Math.cos(i * 269.5 + 183.3) * 0.5 + 0.5) * 340;
        stars.push(<circle key={i} cx={sx} cy={sy} r={i % 5 === 0 ? 1.5 : 0.8} fill="white" opacity={0.3 + (i % 3) * 0.25} />);
      }
      return <>{stars}</>;
    },
  },
  // 4) Mediodia tropical
  {
    key: "tropical",
    label: "Mediodia tropical",
    sky: [
      { offset: "0%", color: "#1565c0" }, { offset: "20%", color: "#1e88e5" },
      { offset: "40%", color: "#42a5f5" }, { offset: "60%", color: "#90caf9" },
      { offset: "78%", color: "#bbdefb" }, { offset: "90%", color: "#e3f2fd" },
      { offset: "100%", color: "#f0f8ff" },
    ],
    sun: { cx: 600, cy: 120, color: "#fff9c4", glowColor: "#fffde7", glowEnd: "#90caf9", show: true },
    terrain: [
      { baseY: 370, fill: "rgba(30,100,50,0.3)", terms: [{ amplitude: 25, frequency: 0.9, phase: 2.8 }, { amplitude: 12, frequency: 2.0, phase: 0.5 }, { amplitude: 6, frequency: 3.8, phase: 4.2 }] },
      { baseY: 410, fill: "rgba(20,80,35,0.45)", terms: [{ amplitude: 20, frequency: 1.3, phase: 1.0 }, { amplitude: 10, frequency: 2.6, phase: 3.5 }, { amplitude: 5, frequency: 5.2, phase: 5.8 }] },
      { baseY: 450, fill: "rgba(15,65,25,0.6)", terms: [{ amplitude: 15, frequency: 1.6, phase: 4.5 }, { amplitude: 7, frequency: 3.4, phase: 2.0 }, { amplitude: 3, frequency: 7.0, phase: 0.5 }] },
      { baseY: 480, fill: "rgba(10,50,18,0.75)", terms: [{ amplitude: 7, frequency: 2.3, phase: 3.0 }, { amplitude: 3, frequency: 4.8, phase: 1.5 }] },
    ],
    cropColor: "rgba(80,150,60,1)", hazeColor: "rgba(200,230,255,0.06)", filter: "saturate(1.2) brightness(1.05)",
  },
  // 5) Tormenta lejana
  {
    key: "storm",
    label: "Tormenta lejana",
    sky: [
      { offset: "0%", color: "#1a1a2e" }, { offset: "18%", color: "#2d2d44" },
      { offset: "35%", color: "#3d3d5c" }, { offset: "50%", color: "#4a4a6a" },
      { offset: "65%", color: "#5a5a78" }, { offset: "78%", color: "#7a7a90" },
      { offset: "88%", color: "#a0a0b0" }, { offset: "100%", color: "#c0c0c8" },
    ],
    sun: { cx: 200, cy: 350, color: "#d0d0d0", glowColor: "#e0e0e8", glowEnd: "#5a5a78", show: false },
    terrain: [
      { baseY: 345, fill: "rgba(40,40,50,0.4)", terms: [{ amplitude: 32, frequency: 0.7, phase: 3.1 }, { amplitude: 16, frequency: 1.6, phase: 0.8 }, { amplitude: 8, frequency: 3.0, phase: 5.5 }] },
      { baseY: 390, fill: "rgba(30,35,30,0.55)", terms: [{ amplitude: 26, frequency: 1.0, phase: 4.8 }, { amplitude: 13, frequency: 2.3, phase: 2.0 }, { amplitude: 6, frequency: 4.5, phase: 0.3 }] },
      { baseY: 435, fill: "rgba(20,28,20,0.7)", terms: [{ amplitude: 18, frequency: 1.4, phase: 1.5 }, { amplitude: 9, frequency: 3.0, phase: 4.2 }, { amplitude: 4, frequency: 6.2, phase: 2.8 }] },
      { baseY: 475, fill: "rgba(12,18,12,0.85)", terms: [{ amplitude: 6, frequency: 2.0, phase: 5.0 }, { amplitude: 3, frequency: 4.5, phase: 0.7 }] },
    ],
    cropColor: "rgba(100,110,90,1)", hazeColor: "rgba(150,150,160,0.08)", filter: "saturate(0.8) brightness(0.9)",
    extras: () => (
      <>
        <line x1="850" y1="80" x2="840" y2="200" stroke="rgba(255,255,220,0.15)" strokeWidth="2" />
        <line x1="840" y1="200" x2="855" y2="220" stroke="rgba(255,255,220,0.12)" strokeWidth="1.5" />
        <line x1="855" y1="220" x2="845" y2="310" stroke="rgba(255,255,220,0.08)" strokeWidth="1" />
        {Array.from({ length: 25 }, (_, i) => {
          const x = 700 + (Math.sin(i * 73.1) * 0.5 + 0.5) * 400;
          const y = 100 + (Math.cos(i * 47.3) * 0.5 + 0.5) * 250;
          return <line key={i} x1={x} y1={y} x2={x - 3} y2={y + 15} stroke="rgba(180,190,210,0.08)" strokeWidth="0.5" />;
        })}
      </>
    ),
  },
];

export function getTemplate(key?: string): LandscapeTemplate {
  return LANDSCAPE_TEMPLATES.find((t) => t.key === key) ?? LANDSCAPE_TEMPLATES[0];
}

// ── SVG renderer ─────────────────────────────────────────────

function FourierLandscape({ template: tplKey, seed = 42 }: { template?: string; seed?: number }) {
  const tpl = getTemplate(tplKey);
  const uid = `ls-${seed}`;

  const paths = useMemo(() => {
    const r = (i: number) => Math.sin(seed * 9301 + i * 4973) * 0.5 + 0.5;
    return tpl.terrain.map((layer) => {
      const terms = layer.terms.map((t, ti) => ({ ...t, phase: t.phase + r(ti + 1) * 2 }));
      return { d: terrainPath(1200, layer.baseY, terms), fill: layer.fill };
    });
  }, [seed, tpl]);

  const cropRows = useMemo(() => {
    return Array.from({ length: 8 }, (_, i) => ({ y: 475 + i * 8, opacity: 0.04 + i * 0.015 }));
  }, []);

  return (
    <svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 w-full h-full" style={{ filter: tpl.filter }}>
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          {tpl.sky.map((s, i) => <stop key={i} offset={s.offset} stopColor={s.color} />)}
        </linearGradient>
        {tpl.sun.show && (
          <radialGradient id={`${uid}-glow`} cx={tpl.sun.cx / 1200} cy={tpl.sun.cy / 600} r="0.25">
            <stop offset="0%" stopColor={tpl.sun.glowColor} stopOpacity="0.7" />
            <stop offset="30%" stopColor={tpl.sun.color} stopOpacity="0.3" />
            <stop offset="100%" stopColor={tpl.sun.glowEnd} stopOpacity="0" />
          </radialGradient>
        )}
      </defs>

      <rect width="1200" height="600" fill={`url(#${uid}-sky)`} />

      {tpl.sun.show && (
        <>
          <ellipse cx={tpl.sun.cx} cy={tpl.sun.cy} rx="280" ry="180" fill={`url(#${uid}-glow)`} />
          <ellipse cx={tpl.sun.cx} cy={tpl.sun.cy} rx="40" ry="38" fill={tpl.sun.color} opacity="0.8" />
          <ellipse cx={tpl.sun.cx} cy={tpl.sun.cy} rx="28" ry="26" fill="white" opacity="0.3" />
        </>
      )}

      {tpl.extras?.(uid)}

      {paths.map((p, i) => <path key={i} d={p.d} fill={p.fill} />)}

      {cropRows.map((row, i) => (
        <line key={i} x1="0" y1={row.y} x2="1200" y2={row.y + (i - 4) * 3}
          stroke={tpl.cropColor} strokeWidth="0.8" opacity={row.opacity} />
      ))}

      <rect y="340" width="1200" height="80" fill={tpl.hazeColor} />
    </svg>
  );
}

// ── SeccionPortada ───────────────────────────────────────────

interface Props {
  contenido: {
    titulo?: string;
    subtitulo?: string;
    imagen_url?: string;
    fecha?: string;
    autor?: string;
    template?: string;
  };
  progress?: number;
}

export function SeccionPortada({ contenido, progress = 1 }: Props) {
  const { titulo, subtitulo, imagen_url, fecha, autor, template } = contenido;

  return (
    <div className="relative w-full h-full">

      {/* Background */}
      {imagen_url ? (
        <img src={imagen_url} alt="" className="absolute inset-0 w-full h-full object-cover" />
      ) : (
        <div className="absolute inset-0">
          <FourierLandscape
            template={template}
            seed={titulo ? titulo.length * 7 + 13 : 42}
          />
        </div>
      )}

      {/* Gradient overlays */}
      <div className="absolute inset-0" style={{
        background: "linear-gradient(180deg, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.05) 40%, rgba(0,0,0,0.4) 75%, rgba(0,0,0,0.7) 100%)",
      }} />

      {/* Noise texture */}
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.12) 1px, transparent 1px)",
        backgroundSize: "18px 18px", opacity: 0.03,
      }} />

      {/* Content — cinematic bottom-left */}
      <div className="absolute inset-0 flex flex-col items-start justify-end text-left pb-[10%] px-[6%] md:px-[6%]">
        <span className="text-xs font-medium tracking-[0.2em] uppercase mb-4"
          style={{
            animation: "portada-fade-in 0.8s ease-out 0.2s both",
            color: "var(--sg-accent, #c8a96e)",
            fontFamily: "var(--sg-font-sans)",
          }}>
          {fecha || "SmartGrow Ecosystem"}
        </span>

        {/* Gold accent line */}
        <div
          className="mb-5"
          style={{
            height: 2,
            background: "linear-gradient(90deg, var(--sg-accent, #c8a96e), transparent)",
            borderRadius: 1,
            animation: "gold-line-in 1s ease-out 0.3s both",
          }}
        />

        <h1 className="font-black text-white leading-[1.02] max-w-6xl"
          style={{
            animation: "portada-title-in 1s ease-out 0.4s both",
            fontFamily: "var(--sg-font-serif)",
            fontSize: "clamp(2.8rem, 8vw, 5.5rem)",
            letterSpacing: "-0.02em",
            textShadow: "0 2px 40px rgba(0,0,0,0.3)",
          }}>
          {titulo || "Sin titulo"}
        </h1>

        {subtitulo && (
          <p className="text-white/55 text-lg md:text-xl max-w-2xl mt-5"
            style={{ animation: "portada-fade-in 0.8s ease-out 0.7s both", fontFamily: "var(--sg-font-sans)" }}>
            {subtitulo}
          </p>
        )}

        {autor && (
          <p className="text-white/35 text-sm mt-3"
            style={{ animation: "portada-fade-in 0.8s ease-out 0.9s both", fontFamily: "var(--sg-font-sans)" }}>
            Por {autor}
          </p>
        )}
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-[5%] inset-x-0 flex flex-col items-center gap-2"
        style={{ animation: "portada-fade-in 0.8s ease-out 1.2s both" }}>
        <span className="text-[11px] tracking-[0.2em] uppercase"
          style={{ color: "rgba(255,255,255,0.3)", fontFamily: "var(--sg-font-sans)", paddingRight: "0.2em" }}>
          Desliza para explorar
        </span>
        <ChevronDown className="h-5 w-5 text-white/25 scroll-indicator-bounce" strokeWidth={1.5} />
      </div>

      {/* Corner branding */}
      <div className="absolute top-6 right-6 hidden md:block"
        style={{ animation: "portada-fade-in 0.8s ease-out 1s both", opacity: 0.35, fontFamily: "var(--sg-font-mono, monospace)" }}>
        <p className="text-[10px] text-white/50 tracking-wider">SMARTGROW ECOSYSTEM</p>
      </div>
    </div>
  );
}
