import { motion } from "framer-motion";
import { icon3dFire } from "@/assets/icons";
import { BRAND, SPACING, DIMENSIONS, TYPOGRAPHY, SPECIAL_TEXT, EASING } from '@/lib/tokens';
import { useAppStore } from '@/lib/store';
import { getTheme } from '@/lib/theme';

interface StreakCounterProps {
  days: number;
  maxDays?: number;
  compact?: boolean;
}

export function StreakCounter({ days, maxDays = 0, compact = false }: StreakCounterProps) {
  const theme = useAppStore((s) => s.theme);
  const t = getTheme(theme);
  const isActive = days > 0;
  const size = compact ? DIMENSIONS.iconSm : DIMENSIONS.iconMd + 4;

  if (compact) {
    return (
      <div className="flex items-center"
        style={{
          gap: SPACING.xs,
          paddingInline: SPACING.sm + 2,
          paddingBlock: SPACING.xs,
          borderRadius: DIMENSIONS.borderRadius * 0.75,
          background: isActive ? 'rgba(255,150,0,0.12)' : t.pill,
        }}>
        <motion.img
          src={icon3dFire} alt="" style={{ width: size, height: size, opacity: isActive ? 1 : 0.3 }}
          animate={isActive ? { scale: [1, 1.2, 1] } : {}}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        />
        <span className="font-extrabold" style={{ color: isActive ? BRAND.orange : t.textMuted, fontSize: TYPOGRAPHY.caption }}>
          {days}
        </span>
      </div>
    );
  }

  return (
    <div className="flex items-center"
      style={{
        gap: SPACING.sm,
        paddingInline: SPACING.lg,
        paddingBlock: SPACING.sm,
        borderRadius: DIMENSIONS.borderRadius,
        background: isActive ? 'rgba(255,150,0,0.1)' : t.pill,
        border: isActive ? '2px solid rgba(255,150,0,0.25)' : `2px solid ${t.border}`,
      }}>
      <motion.img
        src={icon3dFire} alt="" style={{ width: size, height: size, opacity: isActive ? 1 : 0.3 }}
        animate={isActive ? { scale: [1, 1.25, 1], rotate: [0, 5, -5, 0] } : {}}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      />
      <div>
        <motion.span
          className="font-extrabold block leading-none"
          style={{
            color: isActive ? BRAND.orange : t.textMuted,
            fontSize: SPECIAL_TEXT.streakCounter.size,
            fontWeight: SPECIAL_TEXT.streakCounter.weight,
          }}
          key={days}
          initial={{ scale: 1.3 }}
          animate={{ scale: 1 }}
          transition={EASING.springBouncy}
        >
          {days} {days === 1 ? 'día' : 'días'}
        </motion.span>
        <span className="font-semibold" style={{
          color: isActive ? BRAND.orange : t.textMuted,
          fontSize: TYPOGRAPHY.label,
          opacity: isActive ? 0.8 : 1,
        }}>
          {isActive ? 'Racha activa' : 'Sin racha'}
        </span>
      </div>
    </div>
  );
}
