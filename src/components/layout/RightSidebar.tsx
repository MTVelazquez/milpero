import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useNarrativa } from '@/hooks/useNarrativa';
import { useEconomia } from '@/hooks/useEconomia';
import { useTablaClasificacion } from '@/hooks/useTablaClasificacion';
import { useMisiones } from '@/hooks/useMisiones';
import { formatXP } from '@/lib/xpConfig';
import type { ThemeColors } from '@/lib/theme';
import { SPACING, DIMENSIONS, TYPOGRAPHY, ANIMATION, BRAND, MEDALS } from '@/lib/tokens';
import { icon3dFire, icon3dHeart, icon3dCoin, icon3dTrophy, icon3dBolt } from '@/assets/icons';

interface RightSidebarProps {
  t: ThemeColors;
}

export function RightSidebar({ t }: RightSidebarProps) {
  const navigate = useNavigate();
  const narrativa = useNarrativa();
  const { economia } = useEconomia();
  const { ranking } = useTablaClasificacion('semanal');
  const { diarias } = useMisiones();

  const top5 = ranking?.slice(0, 5) ?? [];
  const pendingCount = diarias?.filter(m => m.estado !== 'completada' && m.progreso < m.meta).length ?? 0;

  return (
    <div className="fixed right-0 top-0 bottom-0 flex flex-col overflow-y-auto z-20"
      style={{ width: DIMENSIONS.rightSidebar, gap: SPACING.lg, padding: `${SPACING.xl}px ${SPACING.xl - 4}px` }}>

      {/* Stats bar — floating pills */}
      <div className="flex items-center justify-end" style={{ gap: SPACING.sm, marginBottom: SPACING.sm }}>
        <div className="flex items-center rounded-lg" style={{ gap: SPACING.xs, padding: `${SPACING.xs}px 10px`, background: t.pill }}>
          <motion.img src={icon3dFire} alt="" style={{ width: DIMENSIONS.iconSm, height: DIMENSIONS.iconSm, opacity: narrativa.racha > 0 ? 1 : 0.3 }}
            animate={narrativa.racha > 0 ? { scale: [1, 1.15, 1] } : {}}
            transition={{ duration: 1.5, repeat: Infinity }} />
          <span className="font-extrabold" style={{ fontSize: TYPOGRAPHY.caption, color: narrativa.racha > 0 ? BRAND.orange : t.textMuted }}>
            {narrativa.racha}
          </span>
        </div>
        <div className="flex items-center rounded-lg" style={{ gap: SPACING.xs, padding: `${SPACING.xs}px 10px`, background: t.pill }}>
          <img src={icon3dCoin} alt="" style={{ width: DIMENSIONS.iconSm, height: DIMENSIONS.iconSm }} />
          <span className="font-extrabold" style={{ fontSize: TYPOGRAPHY.caption, color: BRAND.gold }}>{economia?.monedas ?? 0}</span>
        </div>
        <div className="flex items-center rounded-lg" style={{ gap: SPACING.xs, padding: `${SPACING.xs}px 10px`, background: t.pill }}>
          <img src={icon3dHeart} alt="" style={{ width: DIMENSIONS.iconSm, height: DIMENSIONS.iconSm }} />
          <span className="font-extrabold" style={{ fontSize: TYPOGRAPHY.caption, color: BRAND.red }}>{economia?.corazones ?? 5}</span>
        </div>
      </div>

      {/* League card — rounded, floating */}
      <div style={{ borderRadius: DIMENSIONS.borderRadius, padding: SPACING.xl - 4, background: t.card, border: `1px solid ${t.border}` }}>
        <div className="flex items-center justify-between" style={{ marginBottom: SPACING.lg }}>
          <span className="font-extrabold" style={{ fontSize: TYPOGRAPHY.body, color: t.text }}>Gold League</span>
          <button onClick={() => navigate('/leaderboard')}
            className="font-bold uppercase tracking-wide" style={{ fontSize: TYPOGRAPHY.label, color: BRAND.blue, minHeight: DIMENSIONS.minTouchTarget, display: 'flex', alignItems: 'center' }}>
            Ver Liga
          </button>
        </div>
        {top5.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: SPACING.md }}>
            {top5.map((entry: any, i: number) => {
              const medals = ['🥇', '🥈', '🥉'];
              return (
                <div key={entry.usuario_id || i} className="flex items-center" style={{ gap: 10 }}>
                  <span className="text-center font-extrabold" style={{ fontSize: TYPOGRAPHY.body, width: DIMENSIONS.iconMd }}>
                    {i < 3 ? medals[i] : <span style={{ color: t.textMuted }}>{i + 1}</span>}
                  </span>
                  <div className="rounded-full flex items-center justify-center text-white font-extrabold shrink-0"
                    style={{ height: DIMENSIONS.avatarLeaderboardRow, width: DIMENSIONS.avatarLeaderboardRow, fontSize: TYPOGRAPHY.label, background: i === 0 ? MEDALS.gold : i === 1 ? MEDALS.silver : i === 2 ? MEDALS.bronze : t.border }}>
                    {(entry.nombre || 'U')[0]?.toUpperCase()}
                  </div>
                  <span className="flex-1 font-bold truncate" style={{ fontSize: TYPOGRAPHY.caption, color: t.text }}>
                    {entry.nombre || 'Jugador'}
                  </span>
                  <span className="font-extrabold" style={{ fontSize: TYPOGRAPHY.label, color: BRAND.gold }}>
                    {formatXP(entry.xp_total ?? 0)}
                  </span>
                </div>
              );
            })}
          </div>
        ) : (
          <p style={{ fontSize: TYPOGRAPHY.caption, color: t.textMuted }}>
            Completa una misión para entrar a la liga semanal
          </p>
        )}
      </div>

      {/* Daily Quests card — rounded, floating */}
      <div style={{ borderRadius: DIMENSIONS.borderRadius, padding: SPACING.xl - 4, background: t.card, border: `1px solid ${t.border}` }}>
        <div className="flex items-center justify-between" style={{ marginBottom: SPACING.lg }}>
          <span className="font-extrabold" style={{ fontSize: TYPOGRAPHY.body, color: t.text }}>Daily Quests</span>
          <button onClick={() => navigate('/misiones')}
            className="font-bold uppercase tracking-wide" style={{ fontSize: TYPOGRAPHY.label, color: BRAND.blue, minHeight: DIMENSIONS.minTouchTarget, display: 'flex', alignItems: 'center' }}>
            Ver Todo
          </button>
        </div>

        <div className="flex items-center" style={{ gap: SPACING.md }}>
          <img src={icon3dBolt} alt="" className="shrink-0" style={{ width: 36, height: 36 }} />
          <div className="flex-1">
            <p className="font-bold" style={{ fontSize: TYPOGRAPHY.caption, color: t.text }}>
              Ganar {narrativa.diariasTotal * 25} XP
            </p>
            <div className="flex items-center" style={{ gap: SPACING.sm, marginTop: 6 }}>
              <div className="flex-1 rounded-full overflow-hidden" style={{ height: DIMENSIONS.progressBarHeight + 4, background: t.border }}>
                <div className="h-full rounded-full" style={{
                    background: BRAND.gold,
                    transition: `width ${ANIMATION.normal}ms`,
                    width: narrativa.diariasTotal > 0
                      ? `${(narrativa.diariasCompletas / narrativa.diariasTotal) * 100}%`
                      : '0%',
                  }} />
              </div>
              <span className="font-bold" style={{ fontSize: TYPOGRAPHY.label, color: t.textMuted }}>
                {narrativa.diariasCompletas}/{narrativa.diariasTotal}
              </span>
            </div>
          </div>
          <img src={icon3dTrophy} alt="" className="shrink-0" style={{ width: DIMENSIONS.iconMd, height: DIMENSIONS.iconMd, opacity: 0.3 }} />
        </div>

        {pendingCount > 0 && (
          <p className="font-semibold" style={{ fontSize: TYPOGRAPHY.label, marginTop: SPACING.md, color: t.textMuted }}>
            {pendingCount} {pendingCount === 1 ? 'misión pendiente' : 'misiones pendientes'}
          </p>
        )}
      </div>
    </div>
  );
}
