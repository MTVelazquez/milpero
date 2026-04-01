import { useRef, useState, useEffect } from "react";

/**
 * Returns a ref and a boolean that flips to `true` once the element
 * enters the viewport (IntersectionObserver, fires once).
 */
export function useInView<T extends HTMLElement = HTMLDivElement>(
  threshold = 0.15,
): [React.RefObject<T | null>, boolean] {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, visible];
}
