import { useState } from 'react';
import { motion } from 'framer-motion';
import { MiniGameModal } from '@/components/minijuegos/MiniGameModal';
import { mapAlertToGame } from '@/hooks/useMinijuegos';
import type { Alerta } from '@/hooks/useAlertas';
import { icon3dDroplet, icon3dBug, icon3dThermometer, icon3dSwords, icon3dCheck, icon3dStar } from '@/assets/icons';
import { BRAND, BRAND_SHADOWS, ALERT_SEVERITY, SPACING, DIMENSIONS, TYPOGRAPHY, SHADOWS, BUTTON_PRESS } from '@/lib/tokens';
import { useAppStore } from '@/lib/store';
import { getTheme } from '@/lib/theme';

interface QuestCardProps {
  alerta: Alerta;
  parcelaNombre?: string;
  onResolve?: () => void;
}

/* Map alert type to quest icon + quest title */
function getQuestInfo(alerta: Alerta) {
  const text = `${alerta.titulo} ${alerta.descripcion ?? ''}`.toLowerCase();
  if (text.includes('riego') || text.includes('humedad') || text.includes('agua') || text.includes('ndmi'))
    return { icon: icon3dDroplet, quest: 'Misión: Rescate de humedad' };
  if (text.includes('plaga') || text.includes('insecto') || text.includes('enfermedad'))
    return { icon: icon3dBug, quest: 'Misión: Defender el cultivo' };
  if (text.includes('helada') || text.includes('temperatura') || text.includes('frío'))
    return { icon: icon3dThermometer, quest: 'Desafío: Proteger del frío' };
  return { icon: icon3dSwords, quest: 'Misión: Diagnosticar parcela' };
}

const SEV_COLORS: Record<string, { bg: string; shadow: string; xp: string }> = {
  alta:  { bg: ALERT_SEVERITY.alta, shadow: ALERT_SEVERITY.altaShadow, xp: '+80 XP' },
  media: { bg: ALERT_SEVERITY.media, shadow: ALERT_SEVERITY.mediaShadow, xp: '+50 XP' },
  baja:  { bg: ALERT_SEVERITY.baja, shadow: ALERT_SEVERITY.bajaShadow, xp: '+30 XP' },
};

export function AlertBriefingCard({ alerta, parcelaNombre, onResolve }: QuestCardProps) {
  const theme = useAppStore((s) => s.theme);
  const t = getTheme(theme);
  const [showGame, setShowGame] = useState(false);
  const [resolved, setResolved] = useState(false);
  const gameType = mapAlertToGame(alerta);
  const { icon, quest } = getQuestInfo(alerta);
  const sev = SEV_COLORS[alerta.severidad] ?? SEV_COLORS.baja;

  const handleGameComplete = () => {
    setShowGame(false);
    setResolved(true);
    onResolve?.();
  };

  if (resolved) {
    return (
      <div className="flex items-center text-white"
        style={{
          gap: SPACING.md,
          padding: SPACING.lg,
          borderRadius: DIMENSIONS.borderRadius,
          background: BRAND.green,
          boxShadow: `0 4px 0 ${BRAND_SHADOWS.green}`,
        }}>
        <img src={icon3dCheck} alt="" style={{ width: DIMENSIONS.iconLg, height: DIMENSIONS.iconLg }} />
        <span className="font-extrabold" style={{ fontSize: TYPOGRAPHY.body }}>¡Misión completada!</span>
        <img src={icon3dStar} alt="" style={{ width: DIMENSIONS.iconMd, height: DIMENSIONS.iconMd, marginLeft: 'auto' }} />
      </div>
    );
  }

  return (
    <>
      <motion.button
        onClick={() => setShowGame(true)}
        className="w-full flex items-center text-white text-left"
        style={{
          gap: SPACING.lg,
          padding: SPACING.lg,
          borderRadius: DIMENSIONS.borderRadius,
          background: sev.bg,
          boxShadow: `${SHADOWS.button} ${sev.shadow}`,
        }}
        whileTap={BUTTON_PRESS}
      >
        <img src={icon} alt="" className="shrink-0" style={{ width: 48, height: 48 }} />
        <div className="flex-1 min-w-0">
          <p className="font-extrabold leading-tight" style={{ fontSize: TYPOGRAPHY.body }}>{quest}</p>
          {parcelaNombre && (
            <p className="font-bold text-white/70" style={{ fontSize: TYPOGRAPHY.caption, marginTop: 2 }}>{parcelaNombre}</p>
          )}
        </div>
        <div className="shrink-0 text-center">
          <span className="block font-extrabold"
            style={{
              fontSize: TYPOGRAPHY.caption,
              paddingInline: SPACING.md,
              paddingBlock: SPACING.xs + 2,
              borderRadius: DIMENSIONS.borderRadius * 0.75,
              background: 'rgba(255,255,255,0.25)',
            }}>
            ¡Jugar!
          </span>
          <span className="block font-bold text-white/80" style={{ fontSize: TYPOGRAPHY.label, marginTop: SPACING.xs }}>
            {sev.xp}
          </span>
        </div>
      </motion.button>

      {showGame && (
        <MiniGameModal
          tipo={gameType}
          alertTitle={alerta.titulo}
          onComplete={handleGameComplete}
          onCancel={() => setShowGame(false)}
        />
      )}
    </>
  );
}
