import { Link } from "react-router-dom";
import { Leaf, ArrowRight, Sprout } from "lucide-react";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { FloatingContactButton } from "@/components/layout/FloatingContactButton";
import { GlowButton } from "@/components/ui/GlowButton";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { CounterNumber } from "@/components/ui/CounterNumber";
import { useAppStore } from "@/lib/store";
import { getTheme } from "@/lib/theme";

const values = [
  { title: "Confianza", desc: "La base de todas nuestras relaciones con productores." },
  { title: "Transparencia", desc: "Datos abiertos, resultados verificables, sin letra chica." },
  { title: "Impacto Real", desc: "Cada feature que construimos debe mejorar una decisión de campo." },
  { title: "Innovación Responsable", desc: "Tecnología que complementa la experiencia del agricultor." },
];

const techPillars = [
  { num: "01", title: "Satélites", desc: "Imágenes Sentinel-2 cada 5 días con análisis NDVI, NDMI y clasificación de cobertura." },
  { num: "02", title: "Sensores IoT", desc: "Monitoreo en tiempo real de humedad, temperatura y condiciones del suelo." },
  { num: "03", title: "Inteligencia", desc: "Machine learning que analiza patrones y te dice exactamente qué hacer y cuándo." },
];

export default function About() {
  const t = getTheme(useAppStore((s) => s.theme));

  return (
    <div className="min-h-screen relative" style={{ background: t.bg }}>
      <PublicHeader currentPage="about" variant="transparent" />

      {/* ─── HERO ─── */}
      <section className="pt-32 md:pt-40 pb-0">
        <div className="max-w-[800px] mx-auto px-6">
          <AnimatedSection>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/15 bg-primary/[0.04] mb-8">
              <Leaf className="h-4 w-4 text-primary" strokeWidth={1.5} />
              <span className="text-xs font-sans font-semibold uppercase tracking-[0.15em] text-primary">Nuestra Historia</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-[48px] leading-[1.15] mb-8" style={{ color: t.text }}>
              Creemos que el campo merece{" "}
              <br className="hidden sm:block" />
              mejor <em className="text-primary italic">tecnología</em>.
            </h1>
            <p className="text-lg font-sans leading-[1.8] max-w-[680px]" style={{ color: t.textSecondary }}>
              SmartGrow nació de una pregunta simple: ¿por qué los agricultores toman decisiones
              de millones de pesos basándose en intuición, cuando existen satélites orbitando la
              Tierra que pueden ver cada metro de su parcela?
            </p>
          </AnimatedSection>
          {/* Decorative leaf separator */}
          <div className="flex items-center gap-4 my-[60px]">
            <div className="flex-1 h-px" style={{ background: t.border }} />
            <Sprout className="h-5 w-5 text-primary shrink-0" strokeWidth={1.5} />
            <div className="flex-1 h-px" style={{ background: t.border }} />
          </div>
        </div>
      </section>

      {/* ─── MISIÓN Y VISIÓN ─── */}
      <section className="pb-0">
        <div className="max-w-[800px] mx-auto px-6">
          <AnimatedSection>
            <h2 className="text-[28px] mb-12" style={{ color: t.text }}>Lo que nos mueve</h2>
          </AnimatedSection>
          <div className="space-y-10">
            <AnimatedSection delay={0.1}>
              <div className="border-l-[3px] border-primary pl-5">
                <p className="text-[14px] font-sans font-bold uppercase tracking-[1px] text-primary mb-3">Misión</p>
                <p className="text-base font-sans leading-[1.8]" style={{ color: t.textSecondary }}>
                  Empoderar a los agricultores con herramientas tecnológicas de vanguardia que optimicen
                  la producción agrícola, reduzcan el desperdicio de recursos y maximicen la rentabilidad
                  de cada parcela.
                </p>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <div className="border-l-[3px] border-primary pl-5">
                <p className="text-[14px] font-sans font-bold uppercase tracking-[1px] text-primary mb-3">Visión</p>
                <p className="text-base font-sans leading-[1.8]" style={{ color: t.textSecondary }}>
                  Ser líderes en la revolución de la agricultura inteligente, creando un ecosistema donde
                  la tecnología y la naturaleza trabajen en armonía para garantizar la seguridad alimentaria global.
                </p>
              </div>
            </AnimatedSection>
          </div>
          <div className="flex items-center gap-4 my-[60px]">
            <div className="flex-1 h-px" style={{ background: t.border }} />
          </div>
        </div>
      </section>

      {/* ─── NÚMEROS ─── */}
      <section className="pb-0">
        <div className="max-w-[800px] mx-auto px-6">
          <AnimatedSection>
            <div className="flex flex-col md:flex-row items-center justify-center">
              {/* 5,000+ */}
              <div className="flex flex-col items-center text-center px-12 py-6 md:py-0">
                <CounterNumber value={5000} suffix="+" duration={1500} className="text-[40px] font-bold" style={{ color: t.text }} />
                <span className="text-[13px] font-sans mt-1" style={{ color: t.textSecondary }}>Hectáreas monitoreadas</span>
              </div>
              {/* Divider */}
              <div className="hidden md:block w-px h-16" style={{ background: t.border }} />
              <div className="md:hidden w-full h-px" style={{ background: t.border }} />
              {/* 99.9% */}
              <div className="flex flex-col items-center text-center px-12 py-6 md:py-0">
                <CounterNumber value={99.9} suffix="%" decimals={1} duration={1500} className="text-[40px] font-bold" style={{ color: t.text }} />
                <span className="text-[13px] font-sans mt-1" style={{ color: t.textSecondary }}>Uptime del sistema</span>
              </div>
              {/* Divider */}
              <div className="hidden md:block w-px h-16" style={{ background: t.border }} />
              <div className="md:hidden w-full h-px" style={{ background: t.border }} />
              {/* 24/7 */}
              <div className="flex flex-col items-center text-center px-12 py-6 md:py-0">
                <span className="text-[40px] font-bold" style={{ color: t.text }}>24/7</span>
                <span className="text-[13px] font-sans mt-1" style={{ color: t.textSecondary }}>Monitoreo continuo</span>
              </div>
            </div>
          </AnimatedSection>
          <div className="flex items-center gap-4 my-[60px]">
            <div className="flex-1 h-px" style={{ background: t.border }} />
          </div>
        </div>
      </section>

      {/* ─── VALORES ─── */}
      <section className="pb-0">
        <div className="max-w-[800px] mx-auto px-6">
          <AnimatedSection>
            <h2 className="text-[28px] mb-12" style={{ color: t.text }}>Nuestros valores</h2>
          </AnimatedSection>
          <div>
            {values.map((val, i) => (
              <AnimatedSection key={i} delay={0.08 * i}>
                <div className="py-8 flex items-start gap-5" style={{ borderTop: `1px solid ${t.border}` }}>
                  <span className="text-[24px] font-serif leading-none pt-0.5 select-none" style={{ color: t.border }}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="text-lg font-sans font-bold mb-2" style={{ color: t.text }}>{val.title}</h3>
                    <p className="text-[15px] font-sans leading-[1.7]" style={{ color: t.textSecondary }}>{val.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
            <div style={{ borderTop: `1px solid ${t.border}` }} />
          </div>
          <div className="flex items-center gap-4 my-[60px]">
            <div className="flex-1 h-px" style={{ background: t.border }} />
          </div>
        </div>
      </section>

      {/* ─── FOUNDER QUOTE ─── */}
      <section className="pb-0">
        <div className="max-w-[600px] mx-auto px-6 text-center">
          <AnimatedSection>
            <span className="block font-serif text-[80px] leading-none select-none -mb-4" style={{ color: t.border }}>"</span>
            <p className="font-serif italic text-[24px] leading-[1.5] mb-6" style={{ color: t.text }}>
              La tecnología no reemplaza al agricultor.<br />
              Le da superpoderes.
            </p>
            <p className="text-[14px] font-sans uppercase tracking-[0.15em]" style={{ color: t.textMuted }}>
              — Marcelo, Fundador de SmartGrow
            </p>
          </AnimatedSection>
          <div className="flex items-center gap-4 my-[60px] max-w-[800px] mx-auto">
            <div className="flex-1 h-px" style={{ background: t.border }} />
          </div>
        </div>
      </section>

      {/* ─── TECNOLOGÍA ─── */}
      <section className="pb-20">
        <div className="max-w-[800px] mx-auto px-6">
          <AnimatedSection>
            <h2 className="text-[28px] mb-4" style={{ color: t.text }}>Cómo funciona</h2>
            <p className="text-base font-sans leading-[1.8] mb-16" style={{ color: t.textSecondary }}>
              Tres pilares tecnológicos que trabajan juntos para darte visibilidad total de tu campo.
            </p>
          </AnimatedSection>
          <div className="grid md:grid-cols-3 gap-12">
            {techPillars.map((tp, i) => (
              <AnimatedSection key={i} delay={0.1 * i}>
                <div className="group">
                  <span className="block text-[72px] font-extrabold leading-none text-primary/[0.08] group-hover:text-primary/[0.15] transition-colors duration-300 select-none">
                    {tp.num}
                  </span>
                  <h3 className="text-lg font-sans font-bold mt-3 mb-3" style={{ color: t.text }}>{tp.title}</h3>
                  <p className="text-[15px] font-sans leading-[1.7]" style={{ color: t.textSecondary }}>{tp.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="relative py-32 md:py-48 z-10 bg-section-dark topo-lines">
        <div className="max-w-[1100px] mx-auto px-6">
          <AnimatedSection>
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-3xl md:text-[clamp(2.5rem,4vw,3.5rem)] text-section-dark-foreground mb-5 leading-[1.15]">
                Tu próxima cosecha empieza aquí
              </h2>
              <p className="text-[1.05rem] text-section-dark-foreground/60 mb-10 max-w-lg mx-auto font-sans leading-[1.8]">
                Únete a los productores que ya optimizan sus cultivos con SmartGrow.
              </p>
              <Link to="/mi-campo">
                <GlowButton size="lg" className="bg-section-dark-foreground text-section-dark hover:bg-section-dark-foreground/90">
                  Comenzar gratis
                  <ArrowRight className="h-5 w-5" />
                </GlowButton>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="py-20" style={{ background: t.text, color: t.bg }}>
        <div className="max-w-[1100px] mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-10 mb-16">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Leaf className="h-5 w-5 text-primary" strokeWidth={1.5} />
                <span className="text-lg font-serif">SmartGrow</span>
              </div>
              <p className="text-sm font-sans leading-[1.7]" style={{ opacity: 0.5 }}>Agricultura de precisión para el campo moderno.</p>
            </div>
            <div>
              <h4 className="font-sans text-[11px] font-semibold uppercase tracking-[0.15em] mb-4" style={{ opacity: 0.5 }}>Producto</h4>
              <div className="space-y-3 font-sans text-sm">
                <Link to="/pricing" className="block transition-colors duration-200" style={{ opacity: 0.6 }}>Precios</Link>
                <Link to="/mi-campo" className="block transition-colors duration-200" style={{ opacity: 0.6 }}>Dashboard</Link>
              </div>
            </div>
            <div>
              <h4 className="font-sans text-[11px] font-semibold uppercase tracking-[0.15em] mb-4" style={{ opacity: 0.5 }}>Empresa</h4>
              <div className="space-y-3 font-sans text-sm">
                <Link to="/about" className="block transition-colors duration-200" style={{ opacity: 0.6 }}>Nosotros</Link>
                <Link to="/contact" className="block transition-colors duration-200" style={{ opacity: 0.6 }}>Contacto</Link>
              </div>
            </div>
            <div>
              <h4 className="font-sans text-[11px] font-semibold uppercase tracking-[0.15em] mb-4" style={{ opacity: 0.5 }}>Legal</h4>
              <div className="space-y-3 font-sans text-sm">
                <Link to="/privacy" className="block transition-colors duration-200" style={{ opacity: 0.6 }}>Privacidad</Link>
              </div>
            </div>
          </div>
          <div className="pt-10 flex flex-col md:flex-row items-center justify-between gap-4" style={{ borderTop: `1px solid rgba(${t.bg === '#F0F3F5' ? '240,243,245' : '19,31,36'},0.1)` }}>
            <p className="text-sm font-sans" style={{ opacity: 0.35 }}>© {new Date().getFullYear()} SmartGrow Ecosystem. Todos los derechos reservados.</p>
            <a href="https://profiles.eco/smartgrow?ref=tm" rel="noopener" target="_blank">
              <img className="opacity-25 hover:opacity-50 transition-opacity duration-200" alt=".eco profile" src="https://trust.profiles.eco/smartgrow/eco-button.svg?color=%234A5D23" style={{ maxWidth: '2.5rem' }} />
            </a>
          </div>
        </div>
      </footer>

      <FloatingContactButton />
    </div>
  );
}
