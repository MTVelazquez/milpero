import { Trophy, Flame, Star, Zap } from "lucide-react";
import { AchievementShowcase } from "@/components/gamificacion/AchievementShowcase";
import { XPBar } from "@/components/gamificacion/XPBar";
import { StreakCounter } from "@/components/gamificacion/StreakCounter";
import { useLogros } from "@/hooks/useLogros";
import { useNarrativa } from "@/hooks/useNarrativa";
import { formatXP } from "@/lib/xpConfig";
import { useAppStore } from "@/lib/store";
import { getTheme } from "@/lib/theme";
import { BRAND, SPACING, DIMENSIONS, TYPOGRAPHY, SHADOWS, ANIMATION } from '@/lib/tokens';
import { icon3dTrophy, icon3dFire, icon3dStar, icon3dBolt } from "@/assets/icons";

export default function Logros() {
  const t = getTheme(useAppStore((s) => s.theme));
  const { logros, isLoading } = useLogros();
  const { xp, nivel, progress, toNext, racha, rachaMax, logrosDesbloqueados, logrosTotal } = useNarrativa();

  const recentUnlocked = logros.filter((l) => l.desbloqueado).slice(-3).reverse();

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="h-8 w-48 rounded animate-pulse" style={{ background: t.border }} />
        <div className="grid grid-cols-4 gap-3">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="h-24 rounded-xl animate-pulse" style={{ background: t.border }} />
          ))}
        </div>
      </div>
    );
  }

  const statCards = [
    { icon: icon3dBolt, label: "XP Total", value: formatXP(xp), color: BRAND.green },
    { icon: icon3dStar, label: "Nivel", value: `${nivel.nivel} - ${nivel.nombre}`, color: BRAND.blue },
    { icon: icon3dFire, label: "Racha", value: `${racha} dias`, color: BRAND.orange },
    { icon: icon3dTrophy, label: "Logros", value: `${logrosDesbloqueados}/${logrosTotal}`, color: BRAND.gold },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Hero */}
      <div>
        <h1 style={{ fontSize: TYPOGRAPHY.display, fontWeight: 800, color: t.text }}>Vitrina de Logros</h1>
        <p style={{ fontSize: TYPOGRAPHY.caption, fontWeight: 600, color: t.textSecondary, marginTop: SPACING.xs }}>
          Tu progreso como agricultor de precision
        </p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {statCards.map((card) => (
          <div key={card.label} style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: DIMENSIONS.borderRadius, padding: DIMENSIONS.cardPadding }}>
            <img src={card.icon} alt="" className="w-7 h-7 mb-2" />
            <p style={{ fontSize: TYPOGRAPHY.body, fontWeight: 800, color: t.text }}>{card.value}</p>
            <p style={{ fontSize: TYPOGRAPHY.label, fontWeight: 700, color: t.textMuted }} className="uppercase tracking-wider">{card.label}</p>
          </div>
        ))}
      </div>

      {/* XP + Streak */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2" style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: DIMENSIONS.borderRadius, padding: SPACING.xl }}>
          <XPBar xp={xp} nivel={nivel} progress={progress} toNext={toNext} />
        </div>
        <div className="flex items-center justify-center" style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: DIMENSIONS.borderRadius, padding: SPACING.xl }}>
          <StreakCounter days={racha} maxDays={rachaMax} />
        </div>
      </div>

      {/* Recent unlocked */}
      {recentUnlocked.length > 0 && (
        <div>
          <h3 className="text-sm font-extrabold mb-3" style={{ color: t.text }}>Recientes</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {recentUnlocked.map((logro) => (
              <div key={logro.id} className="flex items-center" style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: DIMENSIONS.borderRadius, padding: SPACING.xl, gap: DIMENSIONS.cardPadding }}>
                <span className="text-3xl">{logro.icono}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold truncate" style={{ color: t.text }}>{logro.nombre}</p>
                  <p className="text-[11px] line-clamp-1" style={{ color: t.textMuted }}>{logro.descripcion}</p>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full inline-block mt-1"
                    style={{ background: `${BRAND.green}26`, color: BRAND.green }}>
                    +{logro.xp_recompensa} XP
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Full showcase */}
      <div style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: DIMENSIONS.borderRadius, padding: SPACING.xl }}>
        <AchievementShowcase logros={logros} />
      </div>
    </div>
  );
}
