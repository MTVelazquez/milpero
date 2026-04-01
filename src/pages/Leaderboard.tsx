import { useState } from "react";
import { Trophy } from "lucide-react";
import { LeaderboardWidget } from "@/components/gamificacion/LeaderboardWidget";
import { XPBar } from "@/components/gamificacion/XPBar";
import { useTablaClasificacion } from "@/hooks/useTablaClasificacion";
import { useNarrativa } from "@/hooks/useNarrativa";
import { useAuth } from "@/contexts/AuthContext";
import { formatXP } from "@/lib/xpConfig";
import { useAppStore } from "@/lib/store";
import { getTheme } from "@/lib/theme";
import { BRAND, BRAND_SHADOWS, SPACING, DIMENSIONS, TYPOGRAPHY, SHADOWS, ANIMATION } from '@/lib/tokens';
import { icon3dTrophy } from "@/assets/icons";

export default function Leaderboard() {
  const t = getTheme(useAppStore((s) => s.theme));
  const [periodo, setPeriodo] = useState<'semanal' | 'mensual' | 'all_time'>('semanal');
  const { ranking, isLoading } = useTablaClasificacion(periodo);
  const { xp, nivel, progress, toNext } = useNarrativa();
  const { user } = useAuth();

  const myRank = ranking.findIndex((e) => e.usuario_id === user?.id) + 1;

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Hero */}
      <div className="flex items-center gap-3">
        <img src={icon3dTrophy} alt="" className="w-8 h-8" />
        <div>
          <h1 style={{ fontSize: TYPOGRAPHY.display, fontWeight: 800, color: BRAND.gold }}>Tabla de Clasificación</h1>
          <p style={{ fontSize: TYPOGRAPHY.caption, fontWeight: 600, color: t.textSecondary }}>
            Compite con otros agricultores
          </p>
        </div>
      </div>

      {/* Tu Posicion card */}
      <div style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: DIMENSIONS.borderRadius, padding: SPACING.xl }}>
        <div className="flex items-center gap-4 mb-3">
          <div className="h-12 w-12 rounded-full flex items-center justify-center"
            style={{ background: BRAND.green, boxShadow: `${SHADOWS.badge} ${BRAND_SHADOWS.green}` }}>
            {myRank > 0 ? (
              <span className="text-white font-extrabold text-lg">#{myRank}</span>
            ) : (
              <Trophy className="h-5 w-5 text-white" />
            )}
          </div>
          <div className="flex-1">
            <p className="text-sm font-extrabold" style={{ color: t.text }}>Tu Posición</p>
            <p className="text-xs font-semibold" style={{ color: t.textMuted }}>
              {myRank > 0 ? `Puesto #${myRank} con ${formatXP(xp)} XP` : 'Sigue ganando XP para aparecer'}
            </p>
          </div>
        </div>
        <XPBar xp={xp} nivel={nivel} progress={progress} toNext={toNext} />
      </div>

      {/* Leaderboard */}
      <div style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: DIMENSIONS.borderRadius, padding: SPACING.xl }}>
        <LeaderboardWidget
          ranking={ranking}
          currentUserId={user?.id}
          isLoading={isLoading}
          periodo={periodo}
          onChangePeriodo={setPeriodo}
          showPodium={true}
        />
      </div>
    </div>
  );
}
