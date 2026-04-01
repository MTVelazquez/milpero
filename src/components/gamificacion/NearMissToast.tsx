// ──────────────────────────────────────────────────────────────
// NearMissToast — Candy Crush-style "SO CLOSE!" animated toast
// Shows how close the player was + bonus XP retry incentive
// ──────────────────────────────────────────────────────────────

import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BRAND,
  BRAND_SHADOWS,
  SPACING,
  DIMENSIONS,
  TYPOGRAPHY,
  FONT_WEIGHTS,
  SHADOWS,
  EASING,
  ANIMATION,
} from '@/lib/tokens';
import { useAppStore } from '@/lib/store';
import { getTheme } from '@/lib/theme';
import type { NearMissResult } from '@/lib/nearMissEngine';

interface NearMissToastProps {
  result: NearMissResult;
  score: number;
  maxScore: number;
  show: boolean;
  onDismiss: () => void;
  onRetry?: () => void;
}

export function NearMissToast({
  result,
  score,
  maxScore,
  show,
  onDismiss,
  onRetry,
}: NearMissToastProps) {
  const theme = useAppStore((s) => s.theme);
  const t = getTheme(theme);

  // Auto-dismiss after 5 seconds
  useEffect(() => {
    if (!show) return;
    const timer = setTimeout(onDismiss, 5000);
    return () => clearTimeout(timer);
  }, [show, onDismiss]);

  const pct = maxScore > 0 ? (score / maxScore) * 100 : 0;

  return (
    <AnimatePresence>
      {show && result.isNearMiss && (
        <motion.div
          className="fixed inset-x-0 bottom-0 z-[90] flex justify-center pointer-events-none"
          style={{ paddingBottom: DIMENSIONS.safeAreaBottom + DIMENSIONS.bottomNav + SPACING.lg }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div
            className="pointer-events-auto relative overflow-hidden"
            style={{
              background: t.card,
              border: `2px solid ${BRAND.orange}`,
              borderRadius: DIMENSIONS.borderRadius,
              padding: SPACING.lg,
              maxWidth: 360,
              width: '90%',
              boxShadow: `0 8px 32px rgba(255, 150, 0, 0.25), ${SHADOWS.cardSubtle}`,
            }}
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ ...EASING.springBouncy }}
          >
            {/* Header: emoji + message */}
            <div style={{ display: 'flex', alignItems: 'center', gap: SPACING.sm, marginBottom: SPACING.sm }}>
              <motion.span
                style={{ fontSize: 28 }}
                animate={{ rotate: [0, -10, 10, -10, 0] }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                😮
              </motion.span>
              <div>
                <p
                  style={{
                    color: BRAND.orange,
                    fontSize: TYPOGRAPHY.body,
                    fontWeight: FONT_WEIGHTS.heading,
                    margin: 0,
                    lineHeight: 1.3,
                  }}
                >
                  {result.message}
                </p>
                <p
                  style={{
                    color: t.textSecondary,
                    fontSize: TYPOGRAPHY.caption,
                    fontWeight: FONT_WEIGHTS.body,
                    margin: 0,
                    marginTop: 2,
                  }}
                >
                  {result.encouragement}
                </p>
              </div>
            </div>

            {/* Animated progress bar showing how close */}
            <div
              style={{
                marginBottom: SPACING.md,
                position: 'relative',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: SPACING.xs,
                }}
              >
                <span
                  style={{
                    color: t.textMuted,
                    fontSize: TYPOGRAPHY.label,
                    fontWeight: FONT_WEIGHTS.label,
                  }}
                >
                  Tu puntuación
                </span>
                <span
                  style={{
                    color: BRAND.orange,
                    fontSize: TYPOGRAPHY.label,
                    fontWeight: FONT_WEIGHTS.heading,
                  }}
                >
                  {score}/{maxScore}
                </span>
              </div>

              {/* Bar track */}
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
                {/* Filled portion */}
                <motion.div
                  style={{
                    height: '100%',
                    background: `linear-gradient(90deg, ${BRAND.orange}, ${BRAND.gold})`,
                    borderRadius: DIMENSIONS.borderRadiusPill,
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                >
                  {/* Shimmer sweep */}
                  <motion.div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background:
                        'linear-gradient(110deg, transparent 30%, rgba(255,255,255,0.3) 50%, transparent 70%)',
                    }}
                    animate={{ x: ['-100%', '200%'] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'linear', repeatDelay: 1.5 }}
                  />
                </motion.div>

                {/* Target marker line at 100% */}
                <div
                  style={{
                    position: 'absolute',
                    right: 0,
                    top: -2,
                    bottom: -2,
                    width: 2,
                    background: t.textMuted,
                    borderRadius: 1,
                  }}
                />
              </div>
            </div>

            {/* Retry button with bonus XP incentive */}
            {result.retryIncentive && onRetry && (
              <motion.button
                onClick={onRetry}
                style={{
                  width: '100%',
                  height: DIMENSIONS.buttonSecondary,
                  borderRadius: DIMENSIONS.borderRadius,
                  border: 'none',
                  cursor: 'pointer',
                  background: BRAND.orange,
                  boxShadow: `${SHADOWS.button} ${BRAND_SHADOWS.orange}`,
                  color: '#FFFFFF',
                  fontSize: TYPOGRAPHY.caption,
                  fontWeight: FONT_WEIGHTS.heading,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: SPACING.sm,
                }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97, y: 5, boxShadow: '0 0px 0 transparent' }}
                // Pulsing glow effect
                animate={{
                  boxShadow: [
                    `${SHADOWS.button} ${BRAND_SHADOWS.orange}`,
                    `0 5px 0 ${BRAND_SHADOWS.orange}, 0 0 16px rgba(255, 150, 0, 0.4)`,
                    `${SHADOWS.button} ${BRAND_SHADOWS.orange}`,
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              >
                <span>Reintentar</span>
                <span
                  style={{
                    background: 'rgba(255,255,255,0.2)',
                    borderRadius: DIMENSIONS.borderRadiusPill,
                    padding: `${SPACING.xs}px ${SPACING.sm}px`,
                    fontSize: TYPOGRAPHY.label,
                  }}
                >
                  {result.retryIncentive.text}
                </span>
              </motion.button>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
