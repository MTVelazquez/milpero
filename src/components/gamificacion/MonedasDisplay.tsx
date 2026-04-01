import { motion } from "framer-motion";
import { icon3dCoin } from "@/assets/icons";
import { BRAND, BRAND_SHADOWS, SPACING, DIMENSIONS, TYPOGRAPHY, EASING } from '@/lib/tokens';
import { useAppStore } from '@/lib/store';
import { getTheme } from '@/lib/theme';

interface MonedasDisplayProps {
  monedas: number;
  compact?: boolean;
}

export function MonedasDisplay({ monedas, compact = false }: MonedasDisplayProps) {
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
        background: 'rgba(255,200,0,0.15)',
      }}>
      <img src={icon3dCoin} alt="" className="shrink-0" style={{ width: size, height: size }} />
      <motion.span
        className="font-extrabold"
        style={{ color: BRAND_SHADOWS.gold, fontSize: compact ? TYPOGRAPHY.caption : TYPOGRAPHY.heading - 2 }}
        key={monedas}
        initial={{ scale: 1.4 }}
        animate={{ scale: 1 }}
        transition={EASING.springBouncy}
      >
        {monedas}
      </motion.span>
    </div>
  );
}
