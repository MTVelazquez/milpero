import { useRef, useEffect, useState, type RefObject } from 'react';

/**
 * Returns continuous scroll progress (0-1) for a section.
 * 0 = section top aligns with viewport top.
 * 1 = section bottom aligns with viewport bottom.
 * Uses passive scroll + rAF throttling for performance.
 */
export function useScrollProgress(ref: RefObject<HTMLElement | null>): number {
  const [progress, setProgress] = useState(0);
  const rafId = useRef(0);
  const lastProgress = useRef(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let ticking = false;

    const update = () => {
      const rect = el.getBoundingClientRect();
      const scrollableHeight = el.offsetHeight - window.innerHeight;
      if (scrollableHeight <= 0) {
        ticking = false;
        return;
      }
      const scrolled = -rect.top;
      const p = Math.max(0, Math.min(1, scrolled / scrollableHeight));

      // Only update state if change is perceptible
      if (Math.abs(p - lastProgress.current) > 0.001) {
        lastProgress.current = p;
        setProgress(p);
      }
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        rafId.current = requestAnimationFrame(update);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // initial
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafId.current);
    };
  }, [ref]);

  return progress;
}
