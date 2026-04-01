// ──────────────────────────────────────────────────────────────
// GuidedTour — Reusable spotlight-overlay tour system
// Spec: docs/TUTORIAL_TOOLTIPS.md
// ──────────────────────────────────────────────────────────────
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';
import { useAppStore } from '@/lib/store';
import { getTheme } from '@/lib/theme';
import {
  BRAND,
  BRAND_SHADOWS,
  FONTS,
  TYPOGRAPHY,
  FONT_WEIGHTS,
  SPACING,
  DIMENSIONS,
  ANIMATION,
  EASING,
} from '@/lib/tokens';

// ── Types ────────────────────────────────────────────────────

export interface TourStep {
  /** CSS selector of the element to highlight */
  target: string;
  /** Headline (short, bold) */
  title: string;
  /** Body copy (1-2 sentences) */
  body: string;
  /** Preferred tooltip placement relative to the target */
  placement: 'top' | 'bottom' | 'left' | 'right';
  /** Override the Next-button label (default: "Siguiente") */
  buttonText?: string;
  /** Show PlantaGuardiana avatar (default: false) */
  showAvatar?: boolean;
  /** Pulse ring around target (default: false) */
  pulseTarget?: boolean;
}

export interface GuidedTourProps {
  /** Unique ID — used for localStorage tracking (`tour_${tourId}_complete`) */
  tourId: string;
  /** Ordered list of steps */
  steps: TourStep[];
  /** Fires when the user completes all steps */
  onComplete?: () => void;
  /** Fires when the user skips the tour */
  onSkip?: () => void;
}

// ── Constants ────────────────────────────────────────────────

const OVERLAY_Z = 9998;
const BUBBLE_Z = 9999;
const CUTOUT_PAD = 8;
const CUTOUT_RADIUS = 12;
const GAP_FROM_TARGET = 12;
const MIN_VIEWPORT_MARGIN = 16;
const BUBBLE_MIN_W = 260;
const BUBBLE_MAX_W = 320;
const MIN_SPACE = 200;
const ARROW_SIZE = 8;
const DOT_SIZE = 6;
const DOT_GAP = 6;

// ── Helpers ──────────────────────────────────────────────────

function lsKey(tourId: string) {
  return `tour_${tourId}_complete`;
}

function isTourDone(tourId: string): boolean {
  try {
    return localStorage.getItem(lsKey(tourId)) === 'true';
  } catch {
    return false;
  }
}

function markTourDone(tourId: string) {
  try {
    localStorage.setItem(lsKey(tourId), 'true');
  } catch {
    /* quota exceeded — silently ignore */
  }
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

type Rect = { top: number; left: number; width: number; height: number };

function getTargetRect(selector: string): Rect | null {
  const el = document.querySelector(selector);
  if (!el) return null;
  const r = el.getBoundingClientRect();
  return { top: r.top, left: r.left, width: r.width, height: r.height };
}

type ResolvedPlacement = 'top' | 'bottom' | 'left' | 'right';

function resolvePlacement(
  preferred: ResolvedPlacement,
  target: Rect,
  vw: number,
  vh: number,
): ResolvedPlacement {
  const spaceAbove = target.top;
  const spaceBelow = vh - (target.top + target.height);
  const spaceLeft = target.left;
  const spaceRight = vw - (target.left + target.width);

  if (
    (preferred === 'bottom' && spaceBelow >= MIN_SPACE) ||
    (preferred === 'top' && spaceAbove >= MIN_SPACE) ||
    (preferred === 'left' && spaceLeft >= MIN_SPACE) ||
    (preferred === 'right' && spaceRight >= MIN_SPACE)
  ) {
    return preferred;
  }

  // Fallback priority: bottom > top > right > left
  const ordered: { dir: ResolvedPlacement; space: number }[] = [
    { dir: 'bottom', space: spaceBelow },
    { dir: 'top', space: spaceAbove },
    { dir: 'right', space: spaceRight },
    { dir: 'left', space: spaceLeft },
  ];
  ordered.sort((a, b) => b.space - a.space);
  return ordered[0].dir;
}

function computeBubblePos(
  placement: ResolvedPlacement,
  target: Rect,
  bubbleW: number,
  bubbleH: number,
  vw: number,
  vh: number,
) {
  let top = 0;
  let left = 0;

  switch (placement) {
    case 'bottom':
      top = target.top + target.height + GAP_FROM_TARGET + CUTOUT_PAD;
      left = target.left + target.width / 2 - bubbleW / 2;
      break;
    case 'top':
      top = target.top - bubbleH - GAP_FROM_TARGET - CUTOUT_PAD;
      left = target.left + target.width / 2 - bubbleW / 2;
      break;
    case 'right':
      top = target.top + target.height / 2 - bubbleH / 2;
      left = target.left + target.width + GAP_FROM_TARGET + CUTOUT_PAD;
      break;
    case 'left':
      top = target.top + target.height / 2 - bubbleH / 2;
      left = target.left - bubbleW - GAP_FROM_TARGET - CUTOUT_PAD;
      break;
  }

  // Clamp to viewport
  left = Math.max(MIN_VIEWPORT_MARGIN, Math.min(left, vw - bubbleW - MIN_VIEWPORT_MARGIN));
  top = Math.max(
    DIMENSIONS.statusBarClearance,
    Math.min(top, vh - bubbleH - DIMENSIONS.bottomNav - DIMENSIONS.safeAreaBottom),
  );

  return { top, left };
}

// ── Sprout placeholder SVG ──────────────────────────────────

const SproutIcon: React.FC = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="16" cy="16" r="14" fill={BRAND.green} opacity={0.15} />
    <path
      d="M16 24V16M16 16C14 12 10 11 8 12C10 14 13 15 16 16ZM16 16C18 12 22 11 24 12C22 14 19 15 16 16Z"
      stroke={BRAND.green}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// ── Component ────────────────────────────────────────────────

export const GuidedTour: React.FC<GuidedTourProps> = ({
  tourId,
  steps,
  onComplete,
  onSkip,
}) => {
  const theme = useAppStore((s) => s.theme);
  const t = getTheme(theme);

  const [active, setActive] = useState(false);
  const [step, setStep] = useState(0);
  const [targetRect, setTargetRect] = useState<Rect | null>(null);
  const [bubbleSize, setBubbleSize] = useState<{ w: number; h: number }>({ w: 0, h: 0 });
  const [visible, setVisible] = useState(false); // controls entrance animation

  const bubbleRef = useRef<HTMLDivElement>(null);
  const reduced = useMemo(() => prefersReducedMotion(), []);
  const currentStep = steps[step] as TourStep | undefined;

  // ── Lifecycle: check localStorage, activate ──
  useEffect(() => {
    if (isTourDone(tourId)) return;
    const timer = setTimeout(() => setActive(true), 500);
    return () => clearTimeout(timer);
  }, [tourId]);

  // ── Track target element position ──
  useEffect(() => {
    if (!active || !currentStep) return;

    const measure = () => {
      const rect = getTargetRect(currentStep.target);
      setTargetRect(rect);
    };

    measure();

    // Re-measure on scroll / resize
    const ro = new ResizeObserver(measure);
    const el = document.querySelector(currentStep.target);
    if (el) ro.observe(el);

    window.addEventListener('scroll', measure, true);
    window.addEventListener('resize', measure);

    return () => {
      ro.disconnect();
      window.removeEventListener('scroll', measure, true);
      window.removeEventListener('resize', measure);
    };
  }, [active, step, currentStep]);

  // ── Measure bubble size after render ──
  useEffect(() => {
    if (bubbleRef.current) {
      const { offsetWidth, offsetHeight } = bubbleRef.current;
      setBubbleSize({ w: offsetWidth, h: offsetHeight });
    }
  }, [step, active, targetRect]);

  // ── Entrance animation trigger ──
  useEffect(() => {
    if (!active) return;
    setVisible(false);
    const t2 = requestAnimationFrame(() => {
      requestAnimationFrame(() => setVisible(true));
    });
    return () => cancelAnimationFrame(t2);
  }, [active, step]);

  // ── Lock body scroll ──
  useEffect(() => {
    if (!active) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [active]);

  // ── Keyboard navigation ──
  useEffect(() => {
    if (!active) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleSkip();
      if (e.key === 'Enter' || e.key === 'Tab') {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, step]);

  // ── Actions ──
  const handleNext = useCallback(() => {
    if (step < steps.length - 1) {
      setStep((s) => s + 1);
    } else {
      markTourDone(tourId);
      setActive(false);
      onComplete?.();
    }
  }, [step, steps.length, tourId, onComplete]);

  const handleSkip = useCallback(() => {
    markTourDone(tourId);
    setActive(false);
    onSkip?.();
  }, [tourId, onSkip]);

  // ── Bail early ──
  if (!active || !currentStep) return null;

  const vw = window.innerWidth;
  const vh = window.innerHeight;

  const placement = targetRect
    ? resolvePlacement(currentStep.placement, targetRect, vw, vh)
    : currentStep.placement;

  const bubblePos =
    targetRect && bubbleSize.w > 0
      ? computeBubblePos(placement, targetRect, bubbleSize.w, bubbleSize.h, vw, vh)
      : null;

  const isLastStep = step === steps.length - 1;
  const btnLabel = currentStep.buttonText ?? (isLastStep ? 'Entendido' : 'Siguiente');

  // Animation durations
  const dur = reduced ? 0 : ANIMATION.fast;
  const easing = EASING.default;

  // Theme-aware colours
  const isDark = theme === 'dark';
  const bubbleBg = isDark ? DARK_CARD : LIGHT_CARD;
  const bubbleBorder = isDark ? DARK_BORDER : LIGHT_BORDER;
  const titleColor = isDark ? '#FFFFFF' : '#1A202C';
  const bodyColor = isDark ? '#8BA4B2' : '#64748B';
  const mutedColor = isDark ? '#4A5C64' : '#94A3B8';
  const inactiveDot = isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.15)';
  const completedDot = 'rgba(88,204,2,0.4)';

  return createPortal(
    <>
      {/* ── Overlay with SVG mask cutout ── */}
      <svg
        style={{
          position: 'fixed',
          inset: 0,
          width: '100%',
          height: '100%',
          zIndex: OVERLAY_Z,
          pointerEvents: 'auto',
          transition: reduced ? 'none' : `opacity ${dur}ms ease-out`,
          opacity: visible ? 1 : 0,
        }}
        aria-hidden="true"
      >
        <defs>
          <mask id={`sg-tour-mask-${tourId}`}>
            <rect width="100%" height="100%" fill="white" />
            {targetRect && (
              <rect
                x={targetRect.left - CUTOUT_PAD}
                y={targetRect.top - CUTOUT_PAD}
                width={targetRect.width + CUTOUT_PAD * 2}
                height={targetRect.height + CUTOUT_PAD * 2}
                rx={CUTOUT_RADIUS}
                ry={CUTOUT_RADIUS}
                fill="black"
                style={{
                  transition: reduced
                    ? 'none'
                    : `all ${dur}ms ${easing}`,
                }}
              />
            )}
          </mask>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill="rgba(0,0,0,0.7)"
          mask={`url(#sg-tour-mask-${tourId})`}
        />
      </svg>

      {/* ── Pulse ring ── */}
      {targetRect && currentStep.pulseTarget && !reduced && (
        <div
          style={{
            position: 'fixed',
            top: targetRect.top - CUTOUT_PAD,
            left: targetRect.left - CUTOUT_PAD,
            width: targetRect.width + CUTOUT_PAD * 2,
            height: targetRect.height + CUTOUT_PAD * 2,
            borderRadius: CUTOUT_RADIUS,
            border: `2px solid ${BRAND.green}`,
            zIndex: OVERLAY_Z + 1,
            pointerEvents: 'none',
            animation: 'sg-tour-pulse 1.5s ease-in-out infinite',
          }}
        />
      )}

      {/* ── Tooltip bubble ── */}
      <div
        ref={bubbleRef}
        role="dialog"
        aria-modal="true"
        aria-label={`Paso ${step + 1} de ${steps.length}: ${currentStep.title}`}
        style={{
          position: 'fixed',
          zIndex: BUBBLE_Z,
          minWidth: BUBBLE_MIN_W,
          maxWidth: vw < 360 ? `calc(100vw - 32px)` : BUBBLE_MAX_W,
          padding: DIMENSIONS.cardPadding,
          borderRadius: DIMENSIONS.borderRadius,
          background: bubbleBg,
          border: `1px solid ${bubbleBorder}`,
          boxShadow: '0 4px 24px rgba(0,0,0,0.25)',
          fontFamily: FONTS.body,
          ...(bubblePos
            ? { top: bubblePos.top, left: bubblePos.left }
            : { top: '50%', left: '50%', transform: 'translate(-50%,-50%)' }),
          opacity: visible ? 1 : 0,
          transform: visible
            ? bubblePos
              ? 'scale(1)'
              : 'translate(-50%,-50%) scale(1)'
            : bubblePos
              ? 'scale(0.92)'
              : 'translate(-50%,-50%) scale(0.92)',
          transition: reduced
            ? 'none'
            : `opacity ${dur}ms ${easing}, transform ${dur}ms ${easing}`,
          pointerEvents: 'auto',
        }}
      >
        {/* Arrow */}
        {targetRect && bubblePos && <Arrow placement={placement} bg={bubbleBg} />}

        {/* Avatar (first step only) */}
        {(step === 0 || currentStep.showAvatar) && (
          <div style={{ marginBottom: SPACING.sm }}>
            <SproutIcon />
          </div>
        )}

        {/* Step counter (top-right) */}
        <div
          style={{
            position: 'absolute',
            top: DIMENSIONS.cardPadding,
            right: DIMENSIONS.cardPadding,
            fontSize: TYPOGRAPHY.caption,
            fontWeight: FONT_WEIGHTS.caption,
            color: mutedColor,
          }}
        >
          {step + 1} de {steps.length}
        </div>

        {/* Title */}
        <div
          style={{
            fontSize: TYPOGRAPHY.heading,
            fontWeight: FONT_WEIGHTS.heading,
            fontFamily: FONTS.heading,
            color: titleColor,
            lineHeight: 1.3,
            marginBottom: SPACING.xs,
            paddingRight: 50, // leave space for step counter
          }}
        >
          {currentStep.title}
        </div>

        {/* Body */}
        <div
          style={{
            fontSize: TYPOGRAPHY.body,
            fontWeight: FONT_WEIGHTS.body,
            color: bodyColor,
            lineHeight: 1.5,
            marginBottom: SPACING.md,
          }}
        >
          {currentStep.body}
        </div>

        {/* Actions row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          {/* Progress dots */}
          <div style={{ display: 'flex', gap: DOT_GAP }}>
            {steps.map((_, i) => (
              <div
                key={i}
                style={{
                  width: DOT_SIZE,
                  height: DOT_SIZE,
                  borderRadius: '50%',
                  background:
                    i === step
                      ? BRAND.green
                      : i < step
                        ? completedDot
                        : inactiveDot,
                  transition: reduced ? 'none' : `background-color ${dur}ms ease`,
                }}
              />
            ))}
          </div>

          {/* Buttons */}
          <div style={{ display: 'flex', gap: SPACING.sm, alignItems: 'center' }}>
            {!isLastStep && (
              <button
                onClick={handleSkip}
                style={{
                  background: 'none',
                  border: 'none',
                  color: mutedColor,
                  fontSize: TYPOGRAPHY.caption,
                  fontWeight: FONT_WEIGHTS.caption,
                  fontFamily: FONTS.body,
                  cursor: 'pointer',
                  minHeight: DIMENSIONS.minTouchTarget,
                  padding: `0 ${SPACING.sm}px`,
                }}
                aria-label="Saltar tutorial"
              >
                Saltar
              </button>
            )}
            <button
              onClick={handleNext}
              style={{
                background: BRAND.green,
                color: '#FFFFFF',
                border: 'none',
                borderRadius: DIMENSIONS.borderRadiusPill,
                height: DIMENSIONS.buttonPill,
                paddingLeft: SPACING.lg,
                paddingRight: SPACING.lg,
                fontSize: TYPOGRAPHY.caption,
                fontWeight: FONT_WEIGHTS.label,
                fontFamily: FONTS.body,
                cursor: 'pointer',
                boxShadow: `0 3px 0 ${BRAND_SHADOWS.green}`,
                transition: reduced ? 'none' : `transform 100ms ease, box-shadow 100ms ease`,
              }}
              onMouseDown={(e) => {
                const el = e.currentTarget;
                el.style.transform = 'translateY(3px)';
                el.style.boxShadow = '0 0px 0 transparent';
              }}
              onMouseUp={(e) => {
                const el = e.currentTarget;
                el.style.transform = '';
                el.style.boxShadow = `0 3px 0 ${BRAND_SHADOWS.green}`;
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.transform = '';
                el.style.boxShadow = `0 3px 0 ${BRAND_SHADOWS.green}`;
              }}
              aria-label={btnLabel}
            >
              {btnLabel}
            </button>
          </div>
        </div>
      </div>

      {/* ── Keyframe for pulse ring ── */}
      <style>{`
        @keyframes sg-tour-pulse {
          0%   { transform: scale(1);    opacity: 1;   }
          50%  { transform: scale(1.04); opacity: 0.6; }
          100% { transform: scale(1);    opacity: 1;   }
        }
      `}</style>
    </>,
    document.body,
  );
};

// ── Arrow sub-component ─────────────────────────────────────

const Arrow: React.FC<{ placement: ResolvedPlacement; bg: string }> = ({
  placement,
  bg,
}) => {
  const base: React.CSSProperties = {
    position: 'absolute',
    width: 0,
    height: 0,
  };

  switch (placement) {
    case 'bottom':
      // Arrow points UP (bubble is below target)
      return (
        <div
          style={{
            ...base,
            top: -ARROW_SIZE,
            left: '50%',
            transform: 'translateX(-50%)',
            borderLeft: `${ARROW_SIZE}px solid transparent`,
            borderRight: `${ARROW_SIZE}px solid transparent`,
            borderBottom: `${ARROW_SIZE}px solid ${bg}`,
          }}
        />
      );
    case 'top':
      // Arrow points DOWN (bubble is above target)
      return (
        <div
          style={{
            ...base,
            bottom: -ARROW_SIZE,
            left: '50%',
            transform: 'translateX(-50%)',
            borderLeft: `${ARROW_SIZE}px solid transparent`,
            borderRight: `${ARROW_SIZE}px solid transparent`,
            borderTop: `${ARROW_SIZE}px solid ${bg}`,
          }}
        />
      );
    case 'right':
      // Arrow points LEFT (bubble is to the right of target)
      return (
        <div
          style={{
            ...base,
            top: '50%',
            left: -ARROW_SIZE,
            transform: 'translateY(-50%)',
            borderTop: `${ARROW_SIZE}px solid transparent`,
            borderBottom: `${ARROW_SIZE}px solid transparent`,
            borderRight: `${ARROW_SIZE}px solid ${bg}`,
          }}
        />
      );
    case 'left':
      // Arrow points RIGHT (bubble is to the left of target)
      return (
        <div
          style={{
            ...base,
            top: '50%',
            right: -ARROW_SIZE,
            transform: 'translateY(-50%)',
            borderTop: `${ARROW_SIZE}px solid transparent`,
            borderBottom: `${ARROW_SIZE}px solid transparent`,
            borderLeft: `${ARROW_SIZE}px solid ${bg}`,
          }}
        />
      );
  }
};

// ── Private theme constants (avoids importing DARK/LIGHT objects twice) ──
const DARK_CARD = '#1B2B36';
const DARK_BORDER = '#233845';
const LIGHT_CARD = '#FFFFFF';
const LIGHT_BORDER = '#E2E8F0';

export default GuidedTour;
