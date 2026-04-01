import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Leaf, Shield, Gamepad2, Sprout, ClipboardList, Bell, Target } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useAppStore } from "@/lib/store";
import { getTheme } from "@/lib/theme";
import "@/styles/landing-scroll.css";

gsap.registerPlugin(ScrollTrigger);

const FRAME_COUNT = 600;
const FRAME_SPEED = 1.45;
const SECTION_WINDOW = 0.08;

export default function Landing() {
  const t = getTheme(useAppStore((s) => s.theme));
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const loaderRef = useRef<HTMLDivElement>(null);
  const loaderBarRef = useRef<HTMLDivElement>(null);
  const loaderPctRef = useRef<HTMLSpanElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let destroyed = false;
    const frames: HTMLImageElement[] = [];
    let currentFrame = -1;
    let lenisInstance: Lenis | null = null;
    let rafCallback: ((time: number) => void) | null = null;

    // Force body styles for the landing page
    const origBg = document.body.style.background;
    const origOverflow = document.body.style.overflow;
    const origFont = document.body.style.fontFamily;
    document.body.style.background = "#09090b";
    document.body.style.overflow = "";
    document.body.style.fontFamily = "'DM Sans', sans-serif";

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    // ─── Nav theme: dark over video → light over white sections ───
    let navRafPending = false;
    function handleNavTheme() {
      if (navRafPending) return;
      navRafPending = true;
      requestAnimationFrame(() => {
        navRafPending = false;
        const stats = statsRef.current;
        const header = headerRef.current;
        if (!stats || !header) return;
        header.classList.toggle("lp-header-light", stats.getBoundingClientRect().top <= 200);
      });
    }
    window.addEventListener("scroll", handleNavTheme, { passive: true });

    // ─── High-DPI canvas setup ───
    function resizeCanvas() {
      if (!canvas || !ctx) return;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (currentFrame >= 0) drawFrame(currentFrame);
    }

    // ─── Canvas drawing — cover mode ───
    let bgColor = "#09090b";

    function sampleBgColor(img: HTMLImageElement) {
      const tmp = document.createElement("canvas");
      tmp.width = img.naturalWidth;
      tmp.height = img.naturalHeight;
      const tCtx = tmp.getContext("2d");
      if (!tCtx) return;
      tCtx.drawImage(img, 0, 0);
      const corners = [
        tCtx.getImageData(2, 2, 1, 1).data,
        tCtx.getImageData(img.naturalWidth - 3, 2, 1, 1).data,
        tCtx.getImageData(2, img.naturalHeight - 3, 1, 1).data,
        tCtx.getImageData(img.naturalWidth - 3, img.naturalHeight - 3, 1, 1).data,
      ];
      const r = Math.round(corners.reduce((s, c) => s + c[0], 0) / 4);
      const g = Math.round(corners.reduce((s, c) => s + c[1], 0) / 4);
      const b = Math.round(corners.reduce((s, c) => s + c[2], 0) / 4);
      bgColor = `rgb(${r},${g},${b})`;
    }

    function drawCover(img: HTMLImageElement) {
      if (!canvas || !ctx) return;
      const cw = window.innerWidth;
      const ch = window.innerHeight;
      const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight) * 1.08;
      const dw = img.naturalWidth * scale;
      const dh = img.naturalHeight * scale;
      ctx.drawImage(img, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
    }

    // ─── Crossfade between two adjacent frames for silky transitions ───
    function drawBlendedFrame(frameFloat: number) {
      if (!canvas || !ctx) return;
      const cw = window.innerWidth;
      const ch = window.innerHeight;

      const lower = Math.max(0, Math.floor(frameFloat));
      const upper = Math.min(lower + 1, FRAME_COUNT - 1);
      const blend = frameFloat - lower; // 0..1 fractional part

      const imgA = frames[lower];
      const imgB = frames[upper];
      if (!imgA) return;

      // Clear
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, cw, ch);

      // Draw base frame
      ctx.globalAlpha = 1;
      drawCover(imgA);

      // Crossfade next frame on top when between frames
      if (imgB && imgB !== imgA && blend > 0.005) {
        ctx.globalAlpha = blend;
        drawCover(imgB);
        ctx.globalAlpha = 1;
      }
    }

    // Convenience for single frame (loader / resize)
    function drawFrame(index: number) {
      drawBlendedFrame(index);
    }

    // ─── Progressive frame loading ───
    function loadFrames(): Promise<void> {
      let loaded = 0;
      let resolved = false;

      return new Promise((resolve) => {
        function done() {
          if (resolved) return;
          resolved = true;
          resolve();
        }

        // Safety timeout — show the page after 8s even if frames are still loading
        setTimeout(done, 8000);

        function onLoaded(i: number, img: HTMLImageElement) {
          if (destroyed) return;
          frames[i] = img;
          loaded++;

          // Sample bg color periodically
          if (i % 30 === 0) sampleBgColor(img);

          // Update loader
          const pct = Math.round((loaded / FRAME_COUNT) * 100);
          if (loaderBarRef.current) loaderBarRef.current.style.width = pct + "%";
          if (loaderPctRef.current) loaderPctRef.current.textContent = pct + "%";

          // Draw first frame immediately
          if (i === 0) {
            resizeCanvas();
            currentFrame = 0;
            drawFrame(0);
          }

          if (loaded === FRAME_COUNT) done();
        }

        for (let i = 0; i < FRAME_COUNT; i++) {
          const img = new Image();
          img.onload = () => onLoaded(i, img);
          img.onerror = () => { loaded++; if (loaded === FRAME_COUNT) done(); };
          img.src = `/landing/frames/frame_${String(i + 1).padStart(4, "0")}.webp`;
        }
      });
    }

    // ─── Main init ───
    async function init() {
      await loadFrames();
      if (destroyed) return;

      // Hide loader
      loaderRef.current?.classList.add("hidden");

      // Init Lenis smooth scroll
      lenisInstance = new Lenis({
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      lenisInstance.on("scroll", ScrollTrigger.update);
      rafCallback = (time: number) => lenisInstance?.raf(time * 1000);
      gsap.ticker.add(rafCallback);
      gsap.ticker.lagSmoothing(0);

      setupScrollTriggers();
    }

    // ─── ScrollTrigger setup ───
    function setupScrollTriggers() {
      const container = scrollRef.current;
      if (!container) return;

      // ─── Lerp loop: smooth fractional interpolation + crossfade ───
      let targetFrame = 0;
      let smoothFrame = 0;
      const LERP_SPEED = 0.1;

      function tick() {
        if (destroyed) return;
        const diff = targetFrame - smoothFrame;
        if (Math.abs(diff) > 0.01) {
          smoothFrame += diff * LERP_SPEED;
          // Clamp to valid range
          smoothFrame = Math.max(0, Math.min(smoothFrame, FRAME_COUNT - 1));
          // Draw crossfaded frame using fractional value
          drawBlendedFrame(smoothFrame);
          currentFrame = Math.round(smoothFrame);
        }
        requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);

      // Frame-to-scroll binding (sets target, lerp does the rest)
      ScrollTrigger.create({
        trigger: container,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.5,
        onUpdate: (self) => {
          const accelerated = Math.min(self.progress * FRAME_SPEED, 1);
          targetFrame = accelerated * (FRAME_COUNT - 1);
        },
      });

      // Hero fade (0 → 15%) + scroll indicator fade (0 → 2%)
      ScrollTrigger.create({
        trigger: container,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          const hero = heroRef.current;
          if (!hero) return;
          const opacity = Math.max(0, 1 - self.progress / 0.15);
          hero.style.opacity = String(opacity);
          hero.style.pointerEvents = opacity > 0 ? "" : "none";
          hero.style.visibility = opacity > 0 ? "" : "hidden";

          const scrollInd = hero.querySelector<HTMLElement>(".lp-scroll-ind");
          if (scrollInd) {
            scrollInd.style.opacity = String(Math.max(0, 1 - self.progress / 0.02));
          }
        },
      });

      // Section animations — each with a different entrance type
      container.querySelectorAll<HTMLElement>(".lp-section").forEach((section) => {
        const type = section.dataset.animation;
        const enter = parseFloat(section.dataset.enter || "0") / 100;
        const leave = parseFloat(section.dataset.leave || "100") / 100;
        const mid = ((enter + leave) / 2) * 100;
        section.style.top = mid + "%";
        section.style.transform = "translateY(-50%)";

        const children = section.querySelectorAll(
          ".lp-label, .lp-heading, .lp-body, .lp-btn-primary, .lp-btn-text, .lp-feat"
        );
        const tl = gsap.timeline({ paused: true });

        switch (type) {
          case "fade-up":
            tl.from(children, { y: 50, opacity: 0, stagger: 0.12, duration: 0.9, ease: "power3.out" });
            break;
          case "scale-up":
            tl.from(children, { y: 40, scale: 0.85, opacity: 0, stagger: 0.12, duration: 1.0, ease: "power2.out" });
            break;
          case "blur-up":
            tl.from(children, { y: 50, opacity: 0, filter: "blur(8px)", stagger: 0.12, duration: 1.0, ease: "power3.out" });
            break;
          case "clip-reveal":
            tl.from(children, { clipPath: "inset(100% 0 0 0)", opacity: 0, stagger: 0.15, duration: 1.2, ease: "power4.inOut" });
            break;
          default:
            tl.from(children, { y: 60, opacity: 0, stagger: 0.15, duration: 0.8, ease: "power3.out" });
            break;
        }

        let isIn = false;
        ScrollTrigger.create({
          trigger: container,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          onUpdate: (self) => {
            const p = self.progress;
            if (p >= enter && p <= leave) {
              if (!isIn) {
                isIn = true;
                section.classList.add("active");
                tl.play();
              }
              const fi = Math.min(1, (p - enter) / SECTION_WINDOW);
              const fo = Math.min(1, (leave - p) / SECTION_WINDOW);
              const opacity = Math.min(fi, fo);
              section.style.opacity = String(opacity);
              // Smooth parallax: enter from below, exit upward
              let offsetY = 0;
              if (fi < 1) offsetY = (1 - fi) * 20;
              else if (fo < 1) offsetY = -(1 - fo) * 20;
              section.style.transform = `translateY(calc(-50% + ${offsetY}px))`;
            } else if (isIn) {
              isIn = false;
              section.classList.remove("active");
              tl.progress(0).pause();
              section.style.opacity = "0";
              section.style.transform = "translateY(-50%)";
            }
          },
        });
      });

      // Counter animations
      container.querySelectorAll<HTMLElement>(".lp-stat-num").forEach((el) => {
        const target = parseFloat(el.dataset.value || "0");
        const proxy = { val: 0 };
        gsap.fromTo(proxy, { val: 0 }, {
          val: target,
          duration: 2,
          ease: "power2.out",
          onUpdate() { el.textContent = String(Math.round(proxy.val)); },
          onComplete() { el.textContent = String(target); },
          scrollTrigger: {
            trigger: el.closest(".lp-stats-wrap"),
            start: "top 75%",
            toggleActions: "play none none reset",
          },
        });
      });
    }

    window.addEventListener("resize", resizeCanvas);
    init();

    return () => {
      destroyed = true;
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("scroll", handleNavTheme);
      if (rafCallback) gsap.ticker.remove(rafCallback);
      lenisInstance?.destroy();
      ScrollTrigger.getAll().forEach((t) => t.kill());
      document.body.style.background = origBg;
      document.body.style.overflow = origOverflow;
      document.body.style.fontFamily = origFont;
    };
  }, []);

  // Theme-aware colors for static sections
  const isDark = useAppStore((s) => s.theme) === 'dark';
  const statsBg = isDark ? t.bg : '#fafafa';
  const statsText = isDark ? t.text : '#09090b';
  const statsMuted = isDark ? t.textMuted : '#71717a';
  const statsBorder = isDark ? t.border : '#e4e4e7';
  const proofMuted = isDark ? t.textSecondary : '#a1a1aa';
  const ctaBg = isDark ? t.card : '#fafafa';
  const ctaText = isDark ? t.text : '#09090b';
  const ctaMuted = isDark ? t.textSecondary : '#71717a';
  const ctaNote = isDark ? t.textMuted : '#a1a1aa';
  const footerBg = isDark ? t.nav : '#09090b';
  const footerBorder = isDark ? t.border : '#27272a';
  const footerText = isDark ? t.textSecondary : '#52525b';
  const footerTextDim = isDark ? t.textMuted : '#3f3f46';
  const videoFadeTo = isDark ? t.bg : '#fafafa';

  return (
    <div className="landing-page">

      {/* Loader */}
      <div ref={loaderRef} className="lp-loader">
        <div className="lp-loader-brand">SmartGrow</div>
        <div className="lp-loader-bar">
          <div ref={loaderBarRef} className="lp-loader-fill" style={{ width: "0%" }} />
        </div>
        <span ref={loaderPctRef} className="lp-loader-pct">0%</span>
      </div>

      {/* Header */}
      <header ref={headerRef} className="lp-header">
        <nav>
          <Link to="/" className="lp-nav-logo">
            <Leaf size={18} strokeWidth={1.5} />
            <span>SmartGrow</span>
          </Link>
          <div className="lp-nav-links">
            <Link to="/precios">Precios</Link>
            <Link to="/about">Nosotros</Link>
            <Link to="/contact">Contacto</Link>
            <Link to="/mi-campo" className="lp-nav-cta">Mi Campo</Link>
          </div>
        </nav>
      </header>

      {/* Canvas — fixed fullscreen background */}
      <div className="lp-canvas-wrap">
        <canvas ref={canvasRef} className="lp-canvas" />
      </div>

      {/* Hero Overlay */}
      <div ref={heroRef} className="lp-hero-overlay">
        <div className="lp-hero-content">
          <div className="lp-hero-inner">
            <span className="lp-hero-brand lp-word">SmartGrow</span>
            <h1 className="lp-hero-heading">
              {"Tu campo cobra vida.".split(" ").map((w, i) => (
                <span key={i} className="lp-word">{w}</span>
              ))}
            </h1>
            <p className="lp-hero-tagline lp-word-late">Resolver problemas te recompensa.</p>
            <div className="lp-hero-ctas lp-word-late">
              <Link to="/auth?tab=register" className="lp-btn-primary">
                Empieza tu aventura <span>&rarr;</span>
              </Link>
              <Link to="#demo" className="lp-btn-text">
                Ver demo <span>&rarr;</span>
              </Link>
            </div>
          </div>
        </div>
        <div className="lp-scroll-ind lp-word-late">
          <div className="lp-scroll-line" />
          <span>SCROLL</span>
        </div>
      </div>

      {/* Scroll Container — 900vh drives all scroll-based animations */}
      <div ref={scrollRef} className="lp-scroll">

        {/* Section 2: Value Proposition — Guardián del Campo */}
        <section className="lp-section lp-section-content lp-align-left"
          data-enter="28" data-leave="55" data-animation="fade-up">
          <div className="lp-section-inner">
            <span className="lp-label">Guardián del Campo</span>
            <h2 className="lp-heading">Tu campo necesita un guardián.<br />Tú eres ese guardián.</h2>
            <div className="lp-features">
              <div className="lp-feat">
                <div className="lp-feat-icon"><Shield size={18} strokeWidth={1.5} /></div>
                <div><strong>Protege</strong><span>Alertas inteligentes para plagas, riego y clima.</span></div>
              </div>
              <div className="lp-feat">
                <div className="lp-feat-icon"><Gamepad2 size={18} strokeWidth={1.5} /></div>
                <div><strong>Aprende</strong><span>Mini-juegos que te enseñan agricultura de precisión.</span></div>
              </div>
              <div className="lp-feat">
                <div className="lp-feat-icon"><Sprout size={18} strokeWidth={1.5} /></div>
                <div><strong>Crece</strong><span>Sube de nivel mientras tu cosecha mejora.</span></div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: How it Works — 3 Steps */}
        <section className="lp-section lp-section-content lp-align-left"
          data-enter="58" data-leave="82" data-animation="scale-up">
          <div className="lp-section-inner">
            <span className="lp-label">Cómo funciona</span>
            <h2 className="lp-heading">Tu patrulla diaria, en 3 pasos.</h2>
            <div className="lp-features">
              <div className="lp-feat">
                <div className="lp-feat-icon lp-feat-step"><ClipboardList size={18} strokeWidth={1.5} /></div>
                <div><strong>Paso 1: Registra tu parcela</strong><span>Agrega tu campo y conecta sensores o imágenes satelitales en minutos.</span></div>
              </div>
              <div className="lp-feat">
                <div className="lp-feat-icon lp-feat-step"><Bell size={18} strokeWidth={1.5} /></div>
                <div><strong>Paso 2: Recibe tu briefing matutino</strong><span>Cada mañana, un resumen con la salud de tu campo, clima y alertas activas.</span></div>
              </div>
              <div className="lp-feat">
                <div className="lp-feat-icon lp-feat-step"><Target size={18} strokeWidth={1.5} /></div>
                <div><strong>Paso 3: Completa misiones y protege tu campo</strong><span>Resuelve alertas con mini-juegos, gana XP y sube en el leaderboard.</span></div>
              </div>
            </div>
            <Link to="/auth?tab=register" className="lp-btn-text" style={{ marginTop: "1.5rem" }}>
              Empieza tu patrulla <span>&rarr;</span>
            </Link>
          </div>
        </section>

        {/* Gradient transition from canvas to static sections */}
        <div className="lp-video-fade" style={{ background: `linear-gradient(to bottom, transparent, ${videoFadeTo})` }} />

        {/* Static sections — positioned at the end of the scroll area */}
        <div ref={statsRef} className="lp-static lp-stats-wrap" style={{ background: statsBg }}>
          <div className="lp-stats-inner">
            <div className="lp-stats-grid">
              {[
                { value: 70, suffix: " ha", label: "Hectáreas monitoreadas" },
                { value: 248, label: "Alertas resueltas" },
                { value: 120, label: "Guardianes activos" },
              ].map((s, i) => (
                <div key={i} className="lp-stat-item" style={{ '--lp-stat-sep': statsBorder } as React.CSSProperties}>
                  <span className="lp-stat-num" data-value={s.value} data-decimals="0" style={{ color: statsText }}>0</span>
                  {s.suffix && <span className="lp-stat-suf" style={{ color: statsText }}>{s.suffix}</span>}
                  <span className="lp-stat-label" style={{ color: statsMuted }}>{s.label}</span>
                </div>
              ))}
            </div>
            <div className="lp-proof">
              <span className="lp-proof-item" style={{ color: proofMuted }}><span className="lp-proof-dot" />Piloto con CAETEC — Tec de Monterrey</span>
              <span className="lp-proof-div" style={{ color: statsBorder }}>|</span>
              <span className="lp-proof-item" style={{ color: proofMuted }}>Sentinel-2 · ESA</span>
              <span className="lp-proof-div" style={{ color: statsBorder }}>|</span>
              <span className="lp-proof-item" style={{ color: proofMuted }}>Duolingo para la agricultura</span>
            </div>
          </div>
        </div>

        <div className="lp-static lp-cta-wrap" style={{ background: ctaBg, borderTopColor: statsBorder }}>
          <div className="lp-cta-inner">
            <h2 className="lp-cta-heading" style={{ color: ctaText }}>Tu campo necesita un guardián.<br />La patrulla comienza ahora.</h2>
            <p className="lp-cta-sub" style={{ color: ctaMuted }}>Gratis durante el piloto. Tu planta guardiana te espera.</p>
            <div className="lp-cta-buttons">
              <Link to="/auth?tab=register" className="lp-btn-primary lp-btn-lg">
                Empieza tu patrulla <span>&rarr;</span>
              </Link>
              <Link to="/contact" className="lp-btn-text lp-btn-schedule">Agendar llamada de 30 min</Link>
            </div>
            <p className="lp-cta-note" style={{ color: ctaNote }}>Sin tarjeta de crédito. Sin compromisos.</p>
          </div>
        </div>

        <footer className="lp-footer" style={{ background: footerBg, borderTopColor: footerBorder }}>
          <div className="lp-footer-inner">
            <div className="lp-footer-grid">
              <div>
                <div className="lp-footer-logo">
                  <Leaf size={18} strokeWidth={1.5} />
                  <span>SmartGrow</span>
                </div>
                <a href="https://smartgrow.eco" target="_blank" rel="noopener noreferrer" className="lp-footer-url">smartgrow.eco</a>
              </div>
              <div className="lp-footer-links">
                <Link to="/">Inicio</Link>
                <Link to="/precios">Precios</Link>
                <Link to="/about">Nosotros</Link>
                <Link to="/contact">Contacto</Link>
              </div>
            </div>
            <div className="lp-footer-bottom" style={{ borderTopColor: footerBorder, color: footerText }}>
              <span>&copy; {new Date().getFullYear()} SmartGrow Ecosystem. Hecho en Monterrey, México.</span>
              <span className="lp-footer-data" style={{ color: footerTextDim }}>Datos: Sentinel-2 (ESA) · NASA POWER</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
