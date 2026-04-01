import { useState, useEffect, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';

interface SectionMeta {
  id: string;
  label: string;
}

interface Props {
  sections: SectionMeta[];
}

export function ProgressIndicator({ sections }: Props) {
  const [totalProgress, setTotalProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [pastCover, setPastCover] = useState(false);
  const [mobileLabel, setMobileLabel] = useState('');
  const mobileLabelTimer = useRef<number>();

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        // Use real document height instead of sections * innerHeight
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        setTotalProgress(maxScroll > 0 ? Math.max(0, Math.min(1, window.scrollY / maxScroll)) : 0);
        // Show after scrolling past ~50% of the first viewport (portada)
        setPastCover(window.scrollY > window.innerHeight * 0.5);

        const mid = window.innerHeight / 2;
        let best = 0;
        let bestDist = Infinity;
        sections.forEach((s, i) => {
          const el = document.getElementById(s.id);
          if (!el) return;
          const r = el.getBoundingClientRect();
          const d = Math.abs(r.top + r.height / 2 - mid);
          if (d < bestDist) { bestDist = d; best = i; }
        });
        setActiveIndex(best);
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [sections]);

  // Show mobile label pill briefly when active section changes
  useEffect(() => {
    if (!sections[activeIndex]) return;
    setMobileLabel(sections[activeIndex].label);
    clearTimeout(mobileLabelTimer.current);
    mobileLabelTimer.current = window.setTimeout(() => setMobileLabel(''), 2000);
    return () => clearTimeout(mobileLabelTimer.current);
  }, [activeIndex, sections]);

  const scrollTo = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  if (sections.length === 0) return null;

  const trackH = 240;

  const indicator = (
    <>
      {/* ── Desktop: vertical track (md+) ────────────────── */}
      <div
        className="fixed z-40 hidden md:flex items-center gap-0"
        style={{
          right: 28,
          top: '50%',
          transform: 'translateY(-50%)',
          opacity: pastCover ? 0.6 : 0,
          pointerEvents: pastCover ? 'auto' : 'none',
          transition: 'opacity 0.4s ease',
        }}
        onMouseEnter={(e) => { if (pastCover) e.currentTarget.style.opacity = '1'; }}
        onMouseLeave={(e) => { if (pastCover) e.currentTarget.style.opacity = '0.6'; }}
      >
        {/* Labels column */}
        <div className="relative" style={{ width: 60, height: trackH }}>
          {sections.map((s, i) => {
            const y = sections.length > 1 ? (i / (sections.length - 1)) * trackH : trackH / 2;
            const isActive = i === activeIndex;

            return (
              <div
                key={`label-${s.id}`}
                className="absolute text-right pr-3"
                style={{
                  right: 0,
                  top: y,
                  transform: 'translateY(-50%)',
                  opacity: isActive ? 1 : 0.4,
                  transition: 'opacity 0.3s',
                }}
              >
                <span
                  className="text-[9px] font-semibold tracking-[0.15em] uppercase whitespace-nowrap"
                  style={{
                    color: isActive ? 'var(--sg-primary)' : 'var(--sg-on-surface-variant)',
                    fontFamily: 'var(--sg-font-sans)',
                  }}
                >
                  {s.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Track + dots */}
        <div className="relative" style={{ width: 14, height: trackH }}>
          {/* Track line */}
          <div
            className="absolute"
            style={{
              left: 6,
              top: 0,
              width: 2,
              height: '100%',
              background: 'rgba(200, 169, 110, 0.15)',
              borderRadius: 1,
            }}
          />
          {/* Fill */}
          <div
            className="absolute"
            style={{
              left: 6,
              top: 0,
              width: 2,
              height: `${totalProgress * 100}%`,
              background: 'var(--sg-accent, #c8a96e)',
              borderRadius: 1,
              transition: 'height 0.1s linear',
            }}
          />
          {/* Dots */}
          {sections.map((s, i) => {
            const y = sections.length > 1 ? (i / (sections.length - 1)) * trackH : trackH / 2;
            const isActive = i === activeIndex;
            const isPast = sections.length > 1
              ? (i / (sections.length - 1)) <= totalProgress
              : false;

            return (
              <button
                key={s.id}
                onClick={() => scrollTo(s.id)}
                className="absolute"
                style={{
                  left: 7,
                  top: y,
                  transform: 'translate(-50%, -50%)',
                  padding: 4,
                  cursor: 'pointer',
                  background: 'none',
                  border: 'none',
                }}
              >
                <div
                  style={{
                    width: isActive ? 10 : 6,
                    height: isActive ? 10 : 6,
                    borderRadius: '50%',
                    background: isActive ? 'var(--sg-secondary)' : isPast ? 'var(--sg-accent, #c8a96e)' : 'rgba(200, 169, 110, 0.25)',
                    border: isActive ? '2px solid var(--sg-surface)' : 'none',
                    boxShadow: isActive ? '0 0 0 3px var(--sg-accent, #c8a96e)' : 'none',
                    transition: 'all 0.3s ease',
                  }}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Mobile: bottom progress bar + label pill ──── */}
      <div
        className="fixed bottom-0 left-0 right-0 z-40 md:hidden"
        style={{
          opacity: pastCover ? 1 : 0,
          pointerEvents: 'none',
          transition: 'opacity 0.4s ease',
        }}
      >
        {/* Active section label pill */}
        {mobileLabel && (
          <div
            className="flex justify-center mb-2"
            style={{
              opacity: mobileLabel ? 1 : 0,
              transition: 'opacity 0.3s ease',
            }}
          >
            <span
              className="px-3 py-1 rounded-full text-[10px] font-semibold tracking-[0.12em] uppercase"
              style={{
                background: 'rgba(255, 253, 248, 0.85)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                color: 'var(--sg-primary)',
                border: '1px solid rgba(200, 169, 110, 0.2)',
                fontFamily: 'var(--sg-font-sans)',
              }}
            >
              {mobileLabel}
            </span>
          </div>
        )}

        {/* Gold progress bar */}
        <div
          style={{
            height: 3,
            background: 'rgba(200, 169, 110, 0.15)',
          }}
        >
          <div
            style={{
              height: '100%',
              width: `${totalProgress * 100}%`,
              background: 'var(--sg-accent, #c8a96e)',
              transition: 'width 0.1s linear',
            }}
          />
        </div>
      </div>
    </>
  );

  return createPortal(indicator, document.body);
}
