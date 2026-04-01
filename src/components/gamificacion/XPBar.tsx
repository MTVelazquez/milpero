import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { NivelInfo } from "@/types/gamificacion";
import { BRAND, BRAND_SHADOWS, SPACING, DIMENSIONS, TYPOGRAPHY, SPECIAL_TEXT, SHADOWS, EASING } from '@/lib/tokens';
import { useAppStore } from '@/lib/store';
import { getTheme } from '@/lib/theme';

interface XPBarProps {
  xp: number;
  nivel: NivelInfo;
  progress: number;
  toNext: number;
  compact?: boolean;
  recentGain?: number;
}

export function XPBar({ xp, nivel, progress, toNext, compact = false, recentGain }: XPBarProps) {
  const theme = useAppStore((s) => s.theme);
  const t = getTheme(theme);
  const [showGain, setShowGain] = useState(false);
  const prevXP = useRef(xp);

  useEffect(() => {
    if (xp > prevXP.current) {
      setShowGain(true);
      const timer = setTimeout(() => setShowGain(false), 1800);
      prevXP.current = xp;
      return () => clearTimeout(timer);
    }
    prevXP.current = xp;
  }, [xp]);

  const gainAmount = recentGain ?? (xp - prevXP.current > 0 ? xp - prevXP.current : 0);

  if (compact) {
    return (
      <div className="w-full">
        <div className="flex items-center justify-between mb-1">
          <span className="font-bold" style={{ color: t.textSecondary, fontSize: TYPOGRAPHY.label }}>
            Nv.{nivel.nivel} {nivel.nombre}
          </span>
          <span className="font-bold relative" style={{ color: t.textMuted, fontSize: TYPOGRAPHY.label }}>
            {xp} XP
            <AnimatePresence>
              {showGain && gainAmount > 0 && (
                <motion.span className="absolute -top-4 right-0 font-extrabold"
                  style={{ color: BRAND.gold, fontSize: TYPOGRAPHY.label }}
                  initial={{ opacity: 1, y: 0 }} animate={{ opacity: 0, y: -SPACING.lg }}
                  exit={{ opacity: 0 }} transition={{ duration: 1.5 }}>
                  +{gainAmount}
                </motion.span>
              )}
            </AnimatePresence>
          </span>
        </div>
        <div className="w-full rounded-full overflow-hidden"
          style={{ height: DIMENSIONS.progressBarMiniHeight * 2, background: t.border, borderRadius: DIMENSIONS.borderRadiusPill }}>
          <motion.div className="h-full rounded-full"
            style={{ background: BRAND.green, borderRadius: DIMENSIONS.borderRadiusPill }}
            initial={{ width: 0 }} animate={{ width: `${progress * 100}%` }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} />
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="flex items-center justify-between" style={{ marginBottom: SPACING.sm }}>
        <div className="flex items-center" style={{ gap: SPACING.sm }}>
          <div className="flex items-center justify-center text-white font-extrabold"
            style={{
              height: 32, width: 32, borderRadius: DIMENSIONS.borderRadiusPill,
              background: BRAND.green, boxShadow: `${SHADOWS.badge} ${BRAND_SHADOWS.green}`,
              fontSize: TYPOGRAPHY.caption,
            }}>
            {nivel.nivel}
          </div>
          <span className="font-bold" style={{ color: t.text, fontSize: TYPOGRAPHY.body }}>{nivel.nombre}</span>
        </div>
        <span className="font-bold relative" style={{ color: t.textSecondary, fontSize: TYPOGRAPHY.caption }}>
          {xp.toLocaleString()} XP
          <AnimatePresence>
            {showGain && gainAmount > 0 && (
              <motion.span className="absolute -top-5 right-0 font-extrabold"
                style={{ color: BRAND.gold, fontSize: TYPOGRAPHY.caption }}
                initial={{ opacity: 1, y: 0, scale: 1.3 }} animate={{ opacity: 0, y: -20, scale: 1 }}
                exit={{ opacity: 0 }} transition={{ duration: 1.5 }}>
                +{gainAmount}
              </motion.span>
            )}
          </AnimatePresence>
        </span>
      </div>
      <div className="w-full overflow-hidden"
        style={{ height: DIMENSIONS.progressBarHeight * 2, background: t.border, borderRadius: DIMENSIONS.borderRadiusPill }}>
        <motion.div className="h-full relative overflow-hidden"
          style={{ background: BRAND.green, borderRadius: DIMENSIONS.borderRadiusPill }}
          initial={{ width: 0 }} animate={{ width: `${progress * 100}%` }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
          <motion.div className="absolute inset-0"
            style={{ background: 'linear-gradient(110deg, transparent 30%, rgba(255,255,255,0.2) 50%, transparent 70%)' }}
            animate={{ x: ['-100%', '200%'] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'linear', repeatDelay: 1 }} />
        </motion.div>
      </div>
      {toNext > 0 && (
        <p className="font-semibold" style={{ color: t.textMuted, fontSize: TYPOGRAPHY.label, marginTop: SPACING.xs + 2 }}>
          {toNext.toLocaleString()} XP para nivel {nivel.nivel + 1}
        </p>
      )}
    </div>
  );
}
