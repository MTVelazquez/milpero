import { motion } from "framer-motion";
import { icon3dHeart } from "@/assets/icons";
import { BRAND, SPACING, DIMENSIONS, TYPOGRAPHY, EASING } from '@/lib/tokens';
import { useAppStore } from '@/lib/store';
import { getTheme } from '@/lib/theme';

interface CorazonesDisplayProps {
  corazones: number;
  max?: number;
  compact?: boolean;
}

export function CorazonesDisplay({ corazones, max = 5, compact = false }: CorazonesDisplayProps) {
  const theme = useAppStore((s) => s.theme);
  const t = getTheme(theme);
  const size = compact ? DIMENSIONS.iconSm : DIMENSIONS.iconMd + 4;

  return (
    <div className="flex items-center"
      style={{
        gap: SPACING.xs,
        paddingInline: compact ? SPACING.sm + 2 : SPACING.lg,
        paddingBlock: compact ? SPACING.xs : SPACING.sm,
        borderRadius: DIMENSIONS.borderRadius * 0.75,
        background: 'rgba(255,75,75,0.12)',
      }}>
      <img src={icon3dHeart} alt="" className="shrink-0" style={{ width: size, height: size }} />
      <motion.span
        className="font-extrabold"
        style={{ color: BRAND.red, fontSize: compact ? TYPOGRAPHY.caption : TYPOGRAPHY.heading - 2 }}
        key={corazones}
        initial={{ scale: 1.4 }}
        animate={{ scale: 1 }}
        transition={EASING.springBouncy}
      >
        {corazones}
      </motion.span>
    </div>
  );
}
