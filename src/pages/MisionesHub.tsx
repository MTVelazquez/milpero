import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MissionCard } from '@/components/gamificacion/MissionCard';
import { XPBar } from '@/components/gamificacion/XPBar';
import { useNarrativa } from '@/hooks/useNarrativa';
import { useMisiones } from '@/hooks/useMisiones';
import { useEconomia } from '@/hooks/useEconomia';
import { useLogros } from '@/hooks/useLogros';
import { icon3dFire, icon3dHeart, icon3dCoin, icon3dTrophy, icon3dShop, icon3dParty } from '@/assets/icons';
import { useAppStore } from '@/lib/store';
import { getTheme } from '@/lib/theme';
import { BRAND, SPACING, DIMENSIONS, TYPOGRAPHY, SHADOWS, ANIMATION, BRAND_SHADOWS, BUTTON_PRESS } from '@/lib/tokens';

export default function MisionesHub() {
  const navigate = useNavigate();
  const t = getTheme(useAppStore((s) => s.theme));
  const narrativa = useNarrativa();
  const { diarias, semanales, completarMision } = useMisiones();
  const { economia } = useEconomia();
  const { desbloqueados } = useLogros();
  const recentLogros = desbloqueados?.slice(-3).reverse() ?? [];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: DIMENSIONS.gapSections }}>
      <XPBar xp={narrativa.xp} nivel={narrativa.nivel} progress={narrativa.progress} toNext={narrativa.toNext} />

      {/* Stats */}
      <div className="flex items-center justify-around"
        style={{ padding: `${SPACING.md}px ${DIMENSIONS.cardPadding}px`, borderRadius: DIMENSIONS.borderRadius, background: t.card, border: `1px solid ${t.border}` }}>
        <div className="text-center">
          <img src={icon3dFire} alt="" className="w-8 h-8 mx-auto" />
          <p className="font-extrabold" style={{ color: BRAND.orange, fontSize: TYPOGRAPHY.heading }}>{narrativa.racha}</p>
          <p className="font-bold" style={{ color: t.textMuted, fontSize: TYPOGRAPHY.label }}>Racha</p>
        </div>
        <div style={{ height: 40, width: 1, background: t.border }} />
        <div className="text-center">
          <img src={icon3dHeart} alt="" className="w-8 h-8 mx-auto" />
          <p className="font-extrabold" style={{ color: BRAND.red, fontSize: TYPOGRAPHY.heading }}>{economia?.corazones ?? 5}</p>
          <p className="font-bold" style={{ color: t.textMuted, fontSize: TYPOGRAPHY.label }}>Vidas</p>
        </div>
        <div style={{ height: 40, width: 1, background: t.border }} />
        <div className="text-center">
          <img src={icon3dCoin} alt="" className="w-8 h-8 mx-auto" />
          <p className="font-extrabold" style={{ color: BRAND.gold, fontSize: TYPOGRAPHY.heading }}>{economia?.monedas ?? 0}</p>
          <p className="font-bold" style={{ color: t.textMuted, fontSize: TYPOGRAPHY.label }}>Monedas</p>
        </div>
        <div style={{ height: 40, width: 1, background: t.border }} />
        <div className="text-center">
          <img src={icon3dTrophy} alt="" className="w-8 h-8 mx-auto" />
          <p className="font-extrabold" style={{ color: BRAND.purple, fontSize: TYPOGRAPHY.heading }}>{narrativa.logrosDesbloqueados}</p>
          <p className="font-bold" style={{ color: t.textMuted, fontSize: TYPOGRAPHY.label }}>Logros</p>
        </div>
      </div>

      {/* Daily */}
      <div>
        <div className="flex items-center justify-between" style={{ marginBottom: SPACING.md }}>
          <h2 className="font-extrabold" style={{ fontSize: TYPOGRAPHY.heading }}>Misiones Diarias</h2>
          <span className="font-extrabold" style={{ color: BRAND.green, fontSize: TYPOGRAPHY.body }}>
            {narrativa.diariasCompletas}/{narrativa.diariasTotal}
          </span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: SPACING.md }}>
          {diarias?.length ? diarias.map((m) => (
            <MissionCard key={m.id} mision={m} onComplete={() => completarMision.mutate(m.id)} />
          )) : (
            <div className="text-center" style={{ padding: DIMENSIONS.gapSections, borderRadius: DIMENSIONS.borderRadius, background: `rgba(88,204,2,0.1)`, border: `1px solid ${BRAND.green}` }}>
              <img src={icon3dParty} alt="" className="w-10 h-10 mx-auto" />
              <p className="font-bold" style={{ color: t.textSecondary, fontSize: TYPOGRAPHY.body, marginTop: SPACING.sm }}>Sin misiones pendientes</p>
            </div>
          )}
        </div>
      </div>

      {/* Weekly */}
      <div>
        <div className="flex items-center justify-between" style={{ marginBottom: SPACING.md }}>
          <h2 className="font-extrabold" style={{ fontSize: TYPOGRAPHY.heading }}>Misiones Semanales</h2>
          <span className="font-extrabold" style={{ color: BRAND.blue, fontSize: TYPOGRAPHY.body }}>
            {narrativa.semanalesCompletas}/{narrativa.semanalesTotal}
          </span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: SPACING.md }}>
          {semanales?.length ? semanales.map((m) => (
            <MissionCard key={m.id} mision={m} onComplete={() => completarMision.mutate(m.id)} />
          )) : (
            <div className="text-center" style={{ padding: DIMENSIONS.gapSections, borderRadius: DIMENSIONS.borderRadius, background: `rgba(28,176,246,0.1)`, border: `1px solid ${BRAND.blue}` }}>
              <p className="font-bold" style={{ color: t.textSecondary, fontSize: TYPOGRAPHY.body }}>Sin misiones semanales</p>
            </div>
          )}
        </div>
      </div>

      {/* Recent achievements */}
      {recentLogros.length > 0 && (
        <div>
          <div className="flex items-center justify-between" style={{ marginBottom: SPACING.md }}>
            <h2 className="font-extrabold" style={{ fontSize: TYPOGRAPHY.heading }}>Logros Recientes</h2>
            <button onClick={() => navigate('/logros')} className="font-bold" style={{ color: BRAND.purple, fontSize: TYPOGRAPHY.caption }}>
              Ver todos →
            </button>
          </div>
          <div className="flex" style={{ gap: SPACING.md }}>
            {recentLogros.map((l: any) => (
              <div key={l.id || l.logro_id} className="flex-1 text-center"
                style={{ padding: DIMENSIONS.cardPadding, borderRadius: DIMENSIONS.borderRadius, background: `rgba(168,85,247,0.1)`, border: `1px solid ${BRAND.purple}` }}>
                <span style={{ fontSize: 30 }}>{l.icono || '🏆'}</span>
                <p className="font-bold truncate" style={{ color: t.textSecondary, fontSize: TYPOGRAPHY.caption, marginTop: SPACING.sm }}>{l.nombre || 'Logro'}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quick links */}
      <div className="grid grid-cols-2" style={{ gap: SPACING.md }}>
        <motion.button onClick={() => navigate('/logros')}
          className="text-center text-white"
          style={{ padding: `${SPACING.xl}px 0`, borderRadius: DIMENSIONS.borderRadius, background: BRAND.gold, boxShadow: `${SHADOWS.button} ${BRAND_SHADOWS.gold}` }}
          whileTap={BUTTON_PRESS}>
          <img src={icon3dTrophy} alt="" className="w-10 h-10 mx-auto" />
          <p className="font-extrabold" style={{ fontSize: TYPOGRAPHY.body, marginTop: SPACING.xs }}>Logros</p>
        </motion.button>
        <motion.button onClick={() => navigate('/tienda')}
          className="text-center text-white"
          style={{ padding: `${SPACING.xl}px 0`, borderRadius: DIMENSIONS.borderRadius, background: BRAND.pink, boxShadow: `${SHADOWS.button} ${BRAND_SHADOWS.pink}` }}
          whileTap={BUTTON_PRESS}>
          <img src={icon3dShop} alt="" className="w-10 h-10 mx-auto" />
          <p className="font-extrabold" style={{ fontSize: TYPOGRAPHY.body, marginTop: SPACING.xs }}>Tienda</p>
        </motion.button>
      </div>
    </div>
  );
}
