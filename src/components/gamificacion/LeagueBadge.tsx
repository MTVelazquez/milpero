// ──────────────────────────────────────────────────────────────
// LeagueBadge — Displays current league tier with animated
// promotion/demotion transitions. Compact mode for header/sidebar.
// ──────────────────────────────────────────────────────────────

import { motion, AnimatePresence } from 'framer-motion';
import {
  LEAGUE_TIERS,
  getTierProgress,
  type LeagueTier,
  type ZoneType,
} from '@/lib/leagueEngine';
import {
  BRAND,
  DARK,
  LIGHT,
  DIMENSIONS,
  SPACING,
  TYPOGRAPHY,
  FONT_WEIGHTS,
  SHADOWS,
  EASING,
  type ThemeMode,
  getTokenTheme,
} from '@/lib/tokens';

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------

interface LeagueBadgeProps {
  /** Current trophy count for the user */
  trophies: number;
  /** Theme mode to render in */
  theme?: ThemeMode;
  /** Compact = small inline badge for header / sidebar */
  compact?: boolean;
  /** If provided, shows promotion/demotion animation */
  transition?: 'promoted' | 'demoted' | null;
  /** Current zone in the weekly cohort */
  zone?: ZoneType;
  /** Callback when badge is clicked */
  onClick?: () => void;
}

// ---------------------------------------------------------------------------
// Zone indicator colors
// ---------------------------------------------------------------------------

const ZONE_COLORS: Record<ZoneType, string> = {
  promotion: BRAND.green,
  safe: BRAND.blue,
  demotion: BRAND.red,
};

const ZONE_LABELS: Record<ZoneType, string> = {
  promotion: 'Zona de ascenso',
  safe: 'Zona segura',
  demotion: 'Zona de descenso',
};

// ---------------------------------------------------------------------------
// Animation variants
// ---------------------------------------------------------------------------

const badgeVariants = {
  initial: { scale: 0.8, opacity: 0 },
  animate: { scale: 1, opacity: 1 },
  exit: { scale: 0.8, opacity: 0 },
};

const promotionVariants = {
  initial: { y: 40, scale: 0.6, opacity: 0 },
  animate: {
    y: 0,
    scale: [0.6, 1.2, 1],
    opacity: 1,
    transition: {
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      scale: { times: [0, 0.6, 1] },
    },
  },
  exit: { y: -40, scale: 0.6, opacity: 0 },
};

const demotionVariants = {
  initial: { y: -40, scale: 0.6, opacity: 0 },
  animate: {
    y: 0,
    scale: [0.6, 0.9, 1],
    opacity: 1,
    transition: {
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      scale: { times: [0, 0.6, 1] },
    },
  },
  exit: { y: 40, scale: 0.6, opacity: 0 },
};

// ---------------------------------------------------------------------------
// Compact Badge (header / sidebar)
// ---------------------------------------------------------------------------

function CompactBadge({
  tier,
  trophies,
  t,
  onClick,
}: {
  tier: LeagueTier;
  trophies: number;
  t: typeof DARK;
  onClick?: () => void;
}) {
  return (
    <motion.button
      onClick={onClick}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: SPACING.xs,
        padding: `${SPACING.xs}px ${SPACING.sm}px`,
        borderRadius: DIMENSIONS.borderRadiusPill,
        background: t.card,
        border: `1px solid ${t.border}`,
        cursor: onClick ? 'pointer' : 'default',
      }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <span style={{ fontSize: 16, lineHeight: 1 }}>{tier.icon}</span>
      <span
        style={{
          fontSize: TYPOGRAPHY.label,
          fontWeight: FONT_WEIGHTS.label,
          color: tier.color,
        }}
      >
        {tier.name}
      </span>
      <span
        style={{
          fontSize: TYPOGRAPHY.label,
          fontWeight: FONT_WEIGHTS.caption,
          color: t.textMuted,
        }}
      >
        {trophies}
      </span>
    </motion.button>
  );
}

// ---------------------------------------------------------------------------
// Full Badge
// ---------------------------------------------------------------------------

export function LeagueBadge({
  trophies,
  theme = 'dark',
  compact = false,
  transition = null,
  zone,
  onClick,
}: LeagueBadgeProps) {
  const t = getTokenTheme(theme);
  const { current: tier, next, progress, remaining } = getTierProgress(trophies);

  // Compact mode — just the pill
  if (compact) {
    return <CompactBadge tier={tier} trophies={trophies} t={t} onClick={onClick} />;
  }

  // Choose animation variant based on transition state
  const variants =
    transition === 'promoted'
      ? promotionVariants
      : transition === 'demoted'
        ? demotionVariants
        : badgeVariants;

  return (
    <motion.div
      onClick={onClick}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: SPACING.md,
        padding: SPACING.xl,
        borderRadius: DIMENSIONS.borderRadius,
        background: t.card,
        border: `1px solid ${t.border}`,
        boxShadow: SHADOWS.cardSubtle,
        cursor: onClick ? 'pointer' : 'default',
        overflow: 'hidden',
        position: 'relative',
      }}
      whileHover={onClick ? { boxShadow: SHADOWS.cardHover } : undefined}
    >
      {/* Tier icon with animated transitions */}
      <AnimatePresence mode="wait">
        <motion.div
          key={tier.id}
          variants={variants}
          initial="initial"
          animate="animate"
          exit="exit"
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: SPACING.sm,
          }}
        >
          {/* Glowing circle behind icon */}
          <div
            style={{
              position: 'relative',
              width: 72,
              height: 72,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {/* Outer glow ring */}
            <motion.div
              style={{
                position: 'absolute',
                inset: 0,
                borderRadius: '50%',
                border: `3px solid ${tier.color}`,
                opacity: 0.3,
              }}
              animate={{ opacity: [0.2, 0.5, 0.2], scale: [1, 1.08, 1] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            />
            {/* Inner circle */}
            <div
              style={{
                width: 60,
                height: 60,
                borderRadius: '50%',
                background: `linear-gradient(135deg, ${tier.color}22, ${tier.color}44)`,
                border: `2px solid ${tier.color}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: `0 0 20px ${tier.color}33`,
              }}
            >
              <span style={{ fontSize: 28, lineHeight: 1 }}>{tier.icon}</span>
            </div>
          </div>

          {/* Tier name */}
          <span
            style={{
              fontSize: TYPOGRAPHY.heading,
              fontWeight: FONT_WEIGHTS.heading,
              color: tier.color,
              letterSpacing: '0.02em',
            }}
          >
            {tier.name}
          </span>
        </motion.div>
      </AnimatePresence>

      {/* Trophy count */}
      <span
        style={{
          fontSize: TYPOGRAPHY.caption,
          fontWeight: FONT_WEIGHTS.body,
          color: t.textSecondary,
        }}
      >
        {trophies} trofeos
      </span>

      {/* Progress bar toward next tier */}
      {next && (
        <div style={{ width: '100%', maxWidth: 200 }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: SPACING.xs,
            }}
          >
            <span
              style={{
                fontSize: TYPOGRAPHY.label,
                fontWeight: FONT_WEIGHTS.label,
                color: t.textMuted,
              }}
            >
              {next.icon} {next.name}
            </span>
            <span
              style={{
                fontSize: TYPOGRAPHY.label,
                fontWeight: FONT_WEIGHTS.label,
                color: t.textMuted,
              }}
            >
              {remaining} restantes
            </span>
          </div>
          {/* Track */}
          <div
            style={{
              width: '100%',
              height: DIMENSIONS.progressBarHeight,
              borderRadius: DIMENSIONS.borderRadiusPill,
              background: t.border,
              overflow: 'hidden',
            }}
          >
            <motion.div
              style={{
                height: '100%',
                borderRadius: DIMENSIONS.borderRadiusPill,
                background: `linear-gradient(90deg, ${tier.color}, ${next.color})`,
              }}
              initial={{ width: 0 }}
              animate={{ width: `${progress * 100}%` }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
        </div>
      )}

      {/* Zone indicator */}
      {zone && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: SPACING.xs,
            padding: `${SPACING.xs}px ${SPACING.sm}px`,
            borderRadius: DIMENSIONS.borderRadiusPill,
            background: `${ZONE_COLORS[zone]}18`,
            border: `1px solid ${ZONE_COLORS[zone]}44`,
          }}
        >
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: ZONE_COLORS[zone],
            }}
          />
          <span
            style={{
              fontSize: TYPOGRAPHY.label,
              fontWeight: FONT_WEIGHTS.label,
              color: ZONE_COLORS[zone],
            }}
          >
            {ZONE_LABELS[zone]}
          </span>
        </motion.div>
      )}

      {/* Celebration particles on promotion */}
      {transition === 'promoted' && (
        <>
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              style={{
                position: 'absolute',
                width: 6,
                height: 6,
                borderRadius: '50%',
                background: tier.color,
                top: '40%',
                left: '50%',
              }}
              animate={{
                x: Math.cos((i * Math.PI * 2) / 6) * 60,
                y: Math.sin((i * Math.PI * 2) / 6) * 60 - 20,
                opacity: [1, 0],
                scale: [0, 1.5, 0],
              }}
              transition={{
                duration: 0.8,
                delay: 0.2 + i * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
            />
          ))}
        </>
      )}
    </motion.div>
  );
}
