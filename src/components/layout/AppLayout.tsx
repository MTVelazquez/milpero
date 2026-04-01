import { ReactNode, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BottomNav } from './BottomNav';
import { LeftSidebar } from './LeftSidebar';
import { RightSidebar } from './RightSidebar';
import { useIsMobile } from '@/hooks/use-mobile';
import { LevelUpCelebration } from '@/components/gamificacion/LevelUpCelebration';
import { RuletaDiaria } from '@/components/gamificacion/RuletaDiaria';
import { useGamificacion } from '@/contexts/GamificacionContext';
import { useEconomia } from '@/hooks/useEconomia';
import { useNarrativa } from '@/hooks/useNarrativa';
import { useAppStore } from '@/lib/store';
import { getTheme } from '@/lib/theme';
import { SPACING, DIMENSIONS, TYPOGRAPHY, ANIMATION, BRAND } from '@/lib/tokens';
import { icon3dFire, icon3dHeart, icon3dCoin } from '@/assets/icons';
import type { RuletaPremio } from '@/types/gamificacion';

interface AppLayoutProps {
  children: ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  const isMobile = useIsMobile();
  const navigate = useNavigate();
  const theme = useAppStore((s) => s.theme);
  const t = getTheme(theme);
  const { recentLevelUp, dismissLevelUp, awardXP, awardCoins } = useGamificacion();
  const { economia, gainCorazones, activateEscudo, markRuletaUsed } = useEconomia();
  const narrativa = useNarrativa();
  const [showRuleta, setShowRuleta] = useState(false);

  useEffect(() => {
    const handler = () => setShowRuleta(true);
    window.addEventListener('sg:ruleta', handler);
    return () => window.removeEventListener('sg:ruleta', handler);
  }, []);

  const handleRuletaClaim = async (premio: RuletaPremio) => {
    switch (premio.tipo) {
      case 'xp': await awardXP('ruleta', premio.valor); break;
      case 'monedas': await awardCoins(premio.valor); break;
      case 'corazon': await gainCorazones.mutateAsync(premio.valor); break;
      case 'escudo': await activateEscudo.mutateAsync(premio.valor); break;
    }
    await markRuletaUsed.mutateAsync();
    setShowRuleta(false);
  };

  return (
    <div className="min-h-screen" style={{ background: t.bg }}>
      {/* ── Desktop: Left Sidebar ── */}
      {!isMobile && <LeftSidebar t={t} />}

      {/* ── Desktop: Right Sidebar ── */}
      {!isMobile && <RightSidebar t={t} />}

      {/* ── Mobile: inline stats bar (no header) ── */}
      {isMobile && (
        <div className="flex items-center justify-end" style={{ gap: SPACING.sm, padding: `${SPACING.md}px ${SPACING.lg}px` }}>
          <button onClick={() => navigate('/perfil')} className="flex items-center rounded-lg"
            style={{ background: t.pill, gap: SPACING.xs, padding: `${SPACING.xs}px ${SPACING.sm}px`, minHeight: DIMENSIONS.minTouchTarget }}>
            <motion.img src={icon3dFire} alt="" style={{ width: DIMENSIONS.iconSm, height: DIMENSIONS.iconSm, opacity: narrativa.racha > 0 ? 1 : 0.3 }}
              animate={narrativa.racha > 0 ? { scale: [1, 1.15, 1] } : {}}
              transition={{ duration: 1.5, repeat: Infinity }} />
            <span style={{ fontSize: TYPOGRAPHY.caption, color: narrativa.racha > 0 ? BRAND.orange : t.textMuted }} className="font-extrabold">
              {narrativa.racha}
            </span>
          </button>
          <button onClick={() => navigate('/perfil')} className="flex items-center rounded-lg"
            style={{ background: t.pill, gap: SPACING.xs, padding: `${SPACING.xs}px ${SPACING.sm}px`, minHeight: DIMENSIONS.minTouchTarget }}>
            <img src={icon3dHeart} alt="" style={{ width: DIMENSIONS.iconSm, height: DIMENSIONS.iconSm }} />
            <span style={{ fontSize: TYPOGRAPHY.caption, color: BRAND.red }} className="font-extrabold">{economia?.corazones ?? 5}</span>
          </button>
          <button onClick={() => navigate('/tienda')} className="flex items-center rounded-lg"
            style={{ background: t.pill, gap: SPACING.xs, padding: `${SPACING.xs}px ${SPACING.sm}px`, minHeight: DIMENSIONS.minTouchTarget }}>
            <img src={icon3dCoin} alt="" style={{ width: DIMENSIONS.iconSm, height: DIMENSIONS.iconSm }} />
            <span style={{ fontSize: TYPOGRAPHY.caption, color: BRAND.gold }} className="font-extrabold">{economia?.monedas ?? 0}</span>
          </button>
        </div>
      )}

      {/* ── Main content ── */}
      <main style={{
        paddingBottom: isMobile ? (DIMENSIONS.bottomNav + SPACING.lg) : SPACING.xl,
        marginLeft: isMobile ? 0 : DIMENSIONS.leftSidebar,
        marginRight: isMobile ? 0 : DIMENSIONS.rightSidebar,
      }}>
        <div style={{
          padding: isMobile ? `${SPACING.sm}px ${SPACING.lg}px` : `${SPACING.lg}px ${DIMENSIONS.screenPaddingDesktop}px`,
        }} className="max-w-3xl mx-auto">
          {children}
        </div>
      </main>

      {/* ── Mobile: Bottom Nav ── */}
      {isMobile && <BottomNav t={t} />}

      {recentLevelUp && (
        <LevelUpCelebration
          nivel={recentLevelUp.nivel}
          nombre={recentLevelUp.nombre}
          show={!!recentLevelUp}
          onDismiss={dismissLevelUp}
        />
      )}
      <RuletaDiaria
        open={showRuleta}
        onClose={() => setShowRuleta(false)}
        onClaim={handleRuletaClaim}
      />
    </div>
  );
}
