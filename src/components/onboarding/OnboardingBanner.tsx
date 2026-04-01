import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, X, CheckCircle2, Circle, Sparkles } from 'lucide-react';
import { useOnboarding7Day, DAY_HEADLINES } from '@/hooks/useOnboarding7Day';
import { useAppStore } from '@/lib/store';
import { getTheme } from '@/lib/theme';
import { BRAND, DIMENSIONS, SPACING, TYPOGRAPHY, FONT_WEIGHTS, ANIMATION, EASING } from '@/lib/tokens';

// ──────────────────────────────────────────────────────────────
// OnboardingBanner — Persistent top-bar during 7-day onboarding
// Shows on MiCampoHoy from Day 0 through Day 7.
// After Day 7 completion the banner is dismissible.
// ──────────────────────────────────────────────────────────────

export default function OnboardingBanner() {
  const t = getTheme(useAppStore((s) => s.theme));
  const { day, isNewUser, todaysTasks, completeStep, skipOnboarding, progress } = useOnboarding7Day();
  const [expanded, setExpanded] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  // Don't render if onboarding is done or user dismissed
  if (!isNewUser || dismissed) return null;

  const headline = DAY_HEADLINES[day] ?? '';
  const allTodayDone = todaysTasks.length > 0 && todaysTasks.every((t) => t.completed);

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: ANIMATION.normal / 1000, ease: EASING.default }}
      style={{
        background: t.card,
        border: `1px solid ${t.border}`,
        borderRadius: DIMENSIONS.borderRadius,
        padding: DIMENSIONS.cardPadding,
        marginBottom: SPACING.md,
      }}
    >
      {/* Top row: day label + dismiss (only after day 7) */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: SPACING.sm }}>
          <Sparkles size={DIMENSIONS.iconSm} color={BRAND.gold} />
          <span
            style={{
              fontSize: TYPOGRAPHY.caption,
              fontWeight: FONT_WEIGHTS.label,
              color: BRAND.green,
            }}
          >
            Día {day} de 7
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: SPACING.xs }}>
          {day >= 7 && (
            <button
              onClick={() => setDismissed(true)}
              aria-label="Cerrar banner de onboarding"
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: SPACING.xs,
              }}
            >
              <X size={DIMENSIONS.iconSm} color={t.textMuted} />
            </button>
          )}
        </div>
      </div>

      {/* Headline */}
      <p
        style={{
          fontSize: TYPOGRAPHY.body,
          fontWeight: FONT_WEIGHTS.heading,
          color: t.text,
          marginTop: SPACING.xs,
          lineHeight: 1.3,
        }}
      >
        {headline}
      </p>

      {/* Progress dots — 8 dots for days 0-7 */}
      <div style={{ display: 'flex', gap: SPACING.sm, marginTop: SPACING.md }}>
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            style={{
              width: i === day ? 20 : 8,
              height: 8,
              borderRadius: DIMENSIONS.borderRadiusPill,
              background:
                i < day
                  ? BRAND.green
                  : i === day
                    ? BRAND.green
                    : `${BRAND.green}33`, // 20% opacity
              transition: `all ${ANIMATION.fast}ms`,
            }}
          />
        ))}
      </div>

      {/* Overall progress bar */}
      <div
        style={{
          marginTop: SPACING.md,
          height: DIMENSIONS.progressBarHeight,
          borderRadius: DIMENSIONS.borderRadiusPill,
          background: `${BRAND.green}1A`, // 10% opacity
          overflow: 'hidden',
        }}
      >
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: ANIMATION.normal / 1000, ease: EASING.default }}
          style={{
            height: '100%',
            borderRadius: DIMENSIONS.borderRadiusPill,
            background: BRAND.green,
          }}
        />
      </div>

      <p
        style={{
          fontSize: TYPOGRAPHY.label,
          fontWeight: FONT_WEIGHTS.label,
          color: t.textMuted,
          marginTop: SPACING.xs,
          textAlign: 'right',
        }}
      >
        {progress}% completado
      </p>

      {/* Expand/collapse toggle for today's tasks */}
      <button
        onClick={() => setExpanded((prev) => !prev)}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: SPACING.xs,
          marginTop: SPACING.sm,
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          padding: 0,
          color: BRAND.blue,
          fontSize: TYPOGRAPHY.caption,
          fontWeight: FONT_WEIGHTS.body,
        }}
      >
        {expanded ? 'Ocultar tareas de hoy' : 'Ver tareas de hoy'}
        {expanded ? (
          <ChevronUp size={16} color={BRAND.blue} />
        ) : (
          <ChevronDown size={16} color={BRAND.blue} />
        )}
      </button>

      {/* Task list */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: ANIMATION.fast / 1000 }}
            style={{ overflow: 'hidden' }}
          >
            <div style={{ marginTop: SPACING.md, display: 'flex', flexDirection: 'column', gap: SPACING.sm }}>
              {todaysTasks.map((task) => (
                <div
                  key={task.id}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: SPACING.sm,
                    padding: SPACING.sm,
                    borderRadius: DIMENSIONS.borderRadius / 2,
                    background: task.completed ? `${BRAND.green}0D` : 'transparent',
                  }}
                >
                  {task.completed ? (
                    <CheckCircle2 size={DIMENSIONS.iconMd} color={BRAND.green} style={{ flexShrink: 0, marginTop: 2 }} />
                  ) : (
                    <Circle size={DIMENSIONS.iconMd} color={t.textMuted} style={{ flexShrink: 0, marginTop: 2 }} />
                  )}
                  <div>
                    <p
                      style={{
                        fontSize: TYPOGRAPHY.caption,
                        fontWeight: FONT_WEIGHTS.body,
                        color: task.completed ? t.textMuted : t.text,
                        textDecoration: task.completed ? 'line-through' : 'none',
                      }}
                    >
                      {task.title}
                    </p>
                    <p
                      style={{
                        fontSize: TYPOGRAPHY.label,
                        color: t.textMuted,
                        marginTop: 2,
                      }}
                    >
                      {task.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Today status message */}
            {allTodayDone && (
              <p
                style={{
                  marginTop: SPACING.md,
                  fontSize: TYPOGRAPHY.caption,
                  fontWeight: FONT_WEIGHTS.body,
                  color: BRAND.green,
                  textAlign: 'center',
                }}
              >
                {day < 7
                  ? '¡Completaste las tareas de hoy! Vuelve mañana para el siguiente paso.'
                  : '¡Felicidades, Guardián del Campo! Has completado tu entrenamiento.'}
              </p>
            )}

            {/* Skip option — available any day */}
            <button
              onClick={skipOnboarding}
              style={{
                display: 'block',
                marginTop: SPACING.lg,
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: 0,
                fontSize: TYPOGRAPHY.label,
                color: t.textMuted,
                textDecoration: 'underline',
                textAlign: 'center',
                width: '100%',
              }}
            >
              Saltar onboarding
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
