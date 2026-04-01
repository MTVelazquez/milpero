import { motion } from "framer-motion";
import type { MisionActiva } from "@/types/gamificacion";
import { icon3dCheck } from "@/assets/icons";
import { BRAND, BRAND_SHADOWS, SPACING, DIMENSIONS, TYPOGRAPHY, SHADOWS } from '@/lib/tokens';
import { useAppStore } from '@/lib/store';
import { getTheme } from '@/lib/theme';

interface MissionCardProps {
  mision: MisionActiva;
  onComplete?: () => void;
}

export function MissionCard({ mision, onComplete }: MissionCardProps) {
  const theme = useAppStore((s) => s.theme);
  const t = getTheme(theme);
  const { definicion, progreso, meta, estado } = mision;
  const isComplete = estado === "completada" || progreso >= meta;
  const progressPct = Math.min((progreso / meta) * 100, 100);

  return (
    <motion.div
      className="flex items-center"
      style={{
        gap: SPACING.lg,
        padding: SPACING.lg,
        borderRadius: DIMENSIONS.borderRadius,
        background: isComplete ? 'rgba(88,204,2,0.12)' : t.card,
        border: isComplete ? `2px solid ${BRAND.green}` : `2px solid ${t.border}`,
      }}
      whileTap={!isComplete ? { scale: 0.98 } : undefined}
    >
      {/* Icon circle */}
      <div className="relative shrink-0" style={{ height: 56, width: 56 }}>
        <svg className="-rotate-90" style={{ height: 56, width: 56 }} viewBox="0 0 48 48">
          <circle cx="24" cy="24" r="20" fill="none" stroke={t.border} strokeWidth="4" />
          <circle cx="24" cy="24" r="20" fill="none"
            stroke={isComplete ? BRAND.green : BRAND.blue}
            strokeWidth="4" strokeLinecap="round"
            strokeDasharray={125.66}
            strokeDashoffset={125.66 - (125.66 * progressPct) / 100}
            style={{ transition: 'stroke-dashoffset 0.6s ease' }}
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center" style={{ fontSize: TYPOGRAPHY.heading }}>
          {isComplete ? <img src={icon3dCheck} alt="" style={{ width: DIMENSIONS.iconMd, height: DIMENSIONS.iconMd }} /> : definicion.icono}
        </span>
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <p className={`font-bold leading-tight ${isComplete ? "line-through" : ""}`}
          style={{ color: isComplete ? t.textMuted : t.text, fontSize: TYPOGRAPHY.body }}>
          {definicion.nombre}
        </p>
        <p className="font-semibold" style={{
          color: isComplete ? BRAND.green : t.textMuted,
          fontSize: TYPOGRAPHY.caption,
          marginTop: 2,
        }}>
          {isComplete ? '¡Completada!' : `${progreso} / ${meta}`}
        </p>
      </div>

      {/* Reward badge */}
      <div className="shrink-0 font-extrabold"
        style={{
          paddingInline: SPACING.md,
          paddingBlock: SPACING.xs + 2,
          borderRadius: DIMENSIONS.borderRadius * 0.75,
          fontSize: TYPOGRAPHY.caption,
          background: isComplete ? BRAND.green : BRAND.gold,
          color: isComplete ? 'white' : '#7A6100',
          boxShadow: isComplete ? `${SHADOWS.badge} ${BRAND_SHADOWS.green}` : `${SHADOWS.badge} ${BRAND_SHADOWS.gold}`,
        }}>
        +{definicion.xp_recompensa}
      </div>
    </motion.div>
  );
}
