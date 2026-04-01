/** Clamp value between 0 and 1 */
function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

/**
 * Maps a progress value (0-1) to a sub-range.
 * Returns 0 when progress <= start, 1 when progress >= end.
 */
export function range(progress: number, start: number, end: number): number {
  if (end <= start) return progress >= start ? 1 : 0;
  return clamp01((progress - start) / (end - start));
}

/** Cubic ease-out: fast start, slow end */
export function easeOut(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

/** Cubic ease-in-out */
export function easeInOut(t: number): number {
  return t < 0.5
    ? 4 * t * t * t
    : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/** Linear interpolation between a and b */
export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/**
 * Convenience: map progress sub-range to a value range with optional easing.
 * interpolate(p, 0.2, 0.6, 30, 0, easeOut) → animates from 30 to 0 as p goes 0.2→0.6
 */
export function interpolate(
  progress: number,
  start: number,
  end: number,
  from: number,
  to: number,
  easing: (t: number) => number = (t) => t,
): number {
  const t = range(progress, start, end);
  return lerp(from, to, easing(t));
}
