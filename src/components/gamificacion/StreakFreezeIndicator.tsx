import { motion, AnimatePresence } from 'framer-motion';
import { BRAND, SPACING, DIMENSIONS, TYPOGRAPHY, EASING } from '@/lib/tokens';
import { useAppStore } from '@/lib/store';
import { getTheme } from '@/lib/theme';

// ──────────────────────────────────────────────────────────────
// StreakFreezeIndicator — shows freeze status next to streak
//
//  - Ice crystal when freeze(s) available
//  - "Congelado" badge when freeze is protecting today
//  - Compact mode for HUD, full mode for detail views
// ──────────────────────────────────────────────────────────────

interface StreakFreezeIndicatorProps {
  /** Number of freezes the user currently has equipped */
  freezesAvailable: number;
  /** Whether a freeze is actively protecting today's streak */
  isFreezeActiveToday: boolean;
  /** Compact mode for HUD display */
  compact?: boolean;
}

// SVG ice crystal icon (inline to avoid external dependency)
function IceCrystal({ size = 20, color = '#1CB0F6' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Main vertical line */}
      <line x1="12" y1="2" x2="12" y2="22" stroke={color} strokeWidth="2" strokeLinecap="round" />
      {/* Top-left branch */}
      <line x1="12" y1="6" x2="8" y2="3" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      {/* Top-right branch */}
      <line x1="12" y1="6" x2="16" y2="3" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      {/* Middle-left arm */}
      <line x1="12" y1="12" x2="4" y2="8" stroke={color} strokeWidth="2" strokeLinecap="round" />
      {/* Middle-right arm */}
      <line x1="12" y1="12" x2="20" y2="8" stroke={color} strokeWidth="2" strokeLinecap="round" />
      {/* Lower-left arm */}
      <line x1="12" y1="12" x2="4" y2="16" stroke={color} strokeWidth="2" strokeLinecap="round" />
      {/* Lower-right arm */}
      <line x1="12" y1="12" x2="20" y2="16" stroke={color} strokeWidth="2" strokeLinecap="round" />
      {/* Bottom-left branch */}
      <line x1="12" y1="18" x2="8" y2="21" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      {/* Bottom-right branch */}
      <line x1="12" y1="18" x2="16" y2="21" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function StreakFreezeIndicator({
  freezesAvailable,
  isFreezeActiveToday,
  compact = false,
}: StreakFreezeIndicatorProps) {
  const theme = useAppStore((s) => s.theme);
  const t = getTheme(theme);
  const iconSize = compact ? DIMENSIONS.iconSm : DIMENSIONS.iconMd;

  // Nothing to show if no freezes and not active today
  if (freezesAvailable <= 0 && !isFreezeActiveToday) return null;

  // Active freeze today — show "Congelado" badge
  if (isFreezeActiveToday) {
    return (
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={EASING.springBouncy}
          className="flex items-center"
          style={{
            gap: SPACING.xs,
            paddingInline: compact ? SPACING.sm : SPACING.sm + 2,
            paddingBlock: compact ? SPACING.xs - 1 : SPACING.xs,
            borderRadius: DIMENSIONS.borderRadiusPill,
            background: 'rgba(28, 176, 246, 0.15)',
            border: `1.5px solid rgba(28, 176, 246, 0.3)`,
          }}
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            <IceCrystal size={iconSize - 4} color={BRAND.blue} />
          </motion.div>
          {!compact && (
            <span
              className="font-bold"
              style={{
                color: BRAND.blue,
                fontSize: TYPOGRAPHY.label,
                lineHeight: 1,
              }}
            >
              Congelado
            </span>
          )}
        </motion.div>
      </AnimatePresence>
    );
  }

  // Has freeze(s) available — show ice crystal with count
  return (
    <motion.div
      className="flex items-center"
      style={{
        gap: SPACING.xs - 1,
        paddingInline: compact ? SPACING.xs + 2 : SPACING.sm,
        paddingBlock: compact ? SPACING.xs - 1 : SPACING.xs,
        borderRadius: DIMENSIONS.borderRadiusPill,
        background: t.pill,
      }}
      whileHover={{ scale: 1.05 }}
      title={`${freezesAvailable} congelamiento${freezesAvailable > 1 ? 's' : ''} disponible${freezesAvailable > 1 ? 's' : ''}`}
    >
      <motion.div
        animate={{ opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <IceCrystal size={compact ? iconSize - 4 : iconSize - 2} color={BRAND.blue} />
      </motion.div>
      {freezesAvailable > 1 && (
        <span
          className="font-bold"
          style={{
            color: BRAND.blue,
            fontSize: compact ? TYPOGRAPHY.label - 1 : TYPOGRAPHY.label,
            lineHeight: 1,
          }}
        >
          {freezesAvailable}
        </span>
      )}
    </motion.div>
  );
}
