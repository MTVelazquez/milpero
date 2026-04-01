// ──────────────────────────────────────────────────────────────
// EndowedProgressBar — Mission progress bar that starts pre-filled
// The endowed portion has a shimmer/glow to make it feel "gifted"
// ──────────────────────────────────────────────────────────────

import { motion } from 'framer-motion';
import {
  BRAND,
  BRAND_SHADOWS,
  SPACING,
  DIMENSIONS,
  TYPOGRAPHY,
  FONT_WEIGHTS,
  EASING,
} from '@/lib/tokens';
import { useAppStore } from '@/lib/store';
import { getTheme } from '@/lib/theme';
import type { EndowedProgress } from '@/lib/nearMissEngine';

interface EndowedProgressBarProps {
  /** Endowed progress data from calculateEndowedProgress() */
  endowed: EndowedProgress;
  /** Actual user-earned progress on top of endowed (default 0) */
  earnedProgress?: number;
  /** Optional label override */
  label?: string;
}

export function EndowedProgressBar({
  endowed,
  earnedProgress = 0,
  label,
}: EndowedProgressBarProps) {
  const theme = useAppStore((s) => s.theme);
  const t = getTheme(theme);

  const totalProgress = endowed.currentProgress + earnedProgress;
  const pctEndowed = (endowed.currentProgress / endowed.maxProgress) * 100;
  const pctTotal = Math.min((totalProgress / endowed.maxProgress) * 100, 100);
  const remaining = Math.max(0, endowed.maxProgress - totalProgress);

  const displayLabel =
    label ??
    (totalProgress > 0
      ? `¡Ya llevas ${totalProgress}! Completa ${remaining} más.`
      : endowed.message);

  return (
    <div style={{ width: '100%' }}>
      {/* Label */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: SPACING.xs + 2,
        }}
      >
        <span
          style={{
            color: t.textSecondary,
            fontSize: TYPOGRAPHY.caption,
            fontWeight: FONT_WEIGHTS.body,
          }}
        >
          {displayLabel}
        </span>
        <span
          style={{
            color: BRAND.green,
            fontSize: TYPOGRAPHY.label,
            fontWeight: FONT_WEIGHTS.heading,
          }}
        >
          {totalProgress}/{endowed.maxProgress}
        </span>
      </div>

      {/* Progress track */}
      <div
        style={{
          width: '100%',
          height: DIMENSIONS.progressBarHeight * 2,
          background: t.border,
          borderRadius: DIMENSIONS.borderRadiusPill,
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        {/* Endowed (gifted) portion — with shimmer glow */}
        {pctEndowed > 0 && (
          <motion.div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              height: '100%',
              background: `linear-gradient(90deg, ${BRAND.green}99, ${BRAND.green}CC)`,
              borderRadius: DIMENSIONS.borderRadiusPill,
              overflow: 'hidden',
            }}
            initial={{ width: 0 }}
            animate={{ width: `${pctEndowed}%` }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          >
            {/* Shimmer glow on endowed portion */}
            <motion.div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(110deg, transparent 20%, rgba(255,255,255,0.4) 45%, rgba(255,255,255,0.5) 50%, rgba(255,255,255,0.4) 55%, transparent 80%)',
              }}
              animate={{ x: ['-150%', '250%'] }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: 'linear',
                repeatDelay: 2,
              }}
            />
          </motion.div>
        )}

        {/* Total progress (endowed + earned) — solid fill */}
        <motion.div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            height: '100%',
            background: BRAND.green,
            borderRadius: DIMENSIONS.borderRadiusPill,
            zIndex: 1,
          }}
          initial={{ width: `${pctEndowed}%` }}
          animate={{ width: `${pctTotal}%` }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
        />

        {/* Subtle glow outline on endowed boundary */}
        {pctEndowed > 0 && pctEndowed < 100 && (
          <motion.div
            style={{
              position: 'absolute',
              top: -1,
              bottom: -1,
              width: 3,
              background: `rgba(88, 204, 2, 0.6)`,
              borderRadius: 2,
              zIndex: 2,
              boxShadow: `0 0 8px ${BRAND.green}, 0 0 16px ${BRAND.green}66`,
            }}
            initial={{ left: 0 }}
            animate={{ left: `${pctEndowed}%` }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          />
        )}
      </div>

      {/* Endowed hint (only shown when there is endowed progress and no earned yet) */}
      {endowed.currentProgress > 0 && earnedProgress === 0 && (
        <motion.p
          style={{
            color: t.textMuted,
            fontSize: TYPOGRAPHY.label,
            fontWeight: FONT_WEIGHTS.label,
            marginTop: SPACING.xs,
            margin: 0,
            marginBlockStart: SPACING.xs,
          }}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.4 }}
        >
          Empezaste con ventaja
        </motion.p>
      )}
    </div>
  );
}
