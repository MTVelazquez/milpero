import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LogOut, Settings, UserPen, Calendar, Sparkles } from 'lucide-react';
import { PlantaGuardiana } from '@/components/gamificacion/PlantaGuardiana';
import { XPBar } from '@/components/gamificacion/XPBar';
import { useAuth } from '@/contexts/AuthContext';
import { useNarrativa } from '@/hooks/useNarrativa';
import { useEconomia } from '@/hooks/useEconomia';
import { useEventosNarrativos } from '@/hooks/useEventosNarrativos';
import { getPlantaEmocion } from '@/lib/plantaEmotionEngine';
import { useAlertas } from '@/hooks/useAlertas';
import {
  icon3dFire, icon3dStar, icon3dTrophy, icon3dTarget,
  icon3dSeedling, icon3dBolt, icon3dCheck, icon3dParty, icon3dGear,
} from '@/assets/icons';
import { useAppStore } from '@/lib/store';
import { getTheme } from '@/lib/theme';
import {
  BRAND, SPACING, DIMENSIONS, TYPOGRAPHY, SHADOWS, ANIMATION,
  BRAND_SHADOWS, BUTTON_PRESS, SPECIAL_TEXT, EASING, FONTS, FONT_WEIGHTS, LINE_HEIGHTS,
} from '@/lib/tokens';

// ── Timeline icon / color mapping by event type ──
const EVENT_STYLE: Record<string, { icon: string; color: string; shadow: string }> = {
  mision: { icon: icon3dTarget, color: BRAND.blue, shadow: BRAND_SHADOWS.blue },
  mission: { icon: icon3dTarget, color: BRAND.blue, shadow: BRAND_SHADOWS.blue },
  level_up: { icon: icon3dParty, color: BRAND.gold, shadow: BRAND_SHADOWS.gold },
  logro: { icon: icon3dTrophy, color: BRAND.purple, shadow: BRAND_SHADOWS.purple },
  alerta: { icon: icon3dBolt, color: BRAND.orange, shadow: BRAND_SHADOWS.orange },
  alert: { icon: icon3dBolt, color: BRAND.orange, shadow: BRAND_SHADOWS.orange },
  xp: { icon: icon3dStar, color: BRAND.green, shadow: BRAND_SHADOWS.green },
  planta: { icon: icon3dSeedling, color: BRAND.green, shadow: BRAND_SHADOWS.green },
};

const DEFAULT_EVENT_STYLE = { icon: icon3dCheck, color: BRAND.blue, shadow: BRAND_SHADOWS.blue };

function getTimeAgo(dateStr: string): string {
  const now = Date.now();
  const date = new Date(dateStr).getTime();
  const diff = now - date;
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'ahora';
  if (mins < 60) return `hace ${mins}m`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `hace ${hours}h`;
  const days = Math.floor(hours / 24);
  if (days === 1) return 'ayer';
  return `hace ${days}d`;
}

// ── Stagger variants ──
const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } },
};

export default function PerfilHub() {
  const navigate = useNavigate();
  const t = getTheme(useAppStore((s) => s.theme));
  const { profile, signOut } = useAuth();
  const narrativa = useNarrativa();
  const { economia } = useEconomia();
  const { alertasActivas } = useAlertas();
  const { eventos, marcarLeido } = useEventosNarrativos();

  const plantaEmocion = getPlantaEmocion({
    corazones: economia?.corazones ?? 5,
    corazonesMax: economia?.corazones_max ?? 5,
    alertasActivas: alertasActivas?.length ?? 0,
    rachaDias: narrativa.racha,
    misionesCompletas: narrativa.diariasCompletas ?? 0,
    misionesTotal: narrativa.diariasTotal,
    horaDelDia: new Date().getHours(),
    recentLevelUp: false,
    recentXP: false,
  });

  const joinDate = profile?.created_at
    ? new Date(profile.created_at).toLocaleDateString('es-MX', { year: 'numeric', month: 'long' })
    : null;

  const timelineEvents = eventos.slice(0, 12);

  // ── Stats data ──
  const stats = [
    { icon: icon3dFire, value: narrativa.racha, label: 'Racha actual', color: BRAND.orange },
    { icon: icon3dStar, value: narrativa.xp.toLocaleString(), label: 'XP total', color: BRAND.gold },
    { icon: icon3dTarget, value: (narrativa.diariasCompletas ?? 0) + (narrativa.semanalesCompletas ?? 0), label: 'Misiones', color: BRAND.blue },
    { icon: icon3dTrophy, value: narrativa.logrosDesbloqueados, label: 'Logros', color: BRAND.purple },
  ];

  return (
    <motion.div
      style={{ display: 'flex', flexDirection: 'column', gap: SPACING.xl }}
      variants={containerVariants}
      initial="hidden"
      animate="show"
    >
      {/* ─── 1. HERO CARD ─── */}
      <motion.div
        variants={itemVariants}
        style={{
          borderRadius: DIMENSIONS.borderRadius,
          padding: DIMENSIONS.gapSections,
          background: t.card,
          border: `1px solid ${t.border}`,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Decorative gradient strip at top */}
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: 4,
          background: `linear-gradient(90deg, ${BRAND.green}, ${BRAND.blue}, ${BRAND.purple})`,
        }} />

        <div className="flex flex-col items-center" style={{ paddingTop: SPACING.sm }}>
          {/* Avatar */}
          <div
            className="rounded-full flex items-center justify-center font-extrabold text-white"
            style={{
              height: DIMENSIONS.avatarProfileHero,
              width: DIMENSIONS.avatarProfileHero,
              fontSize: SPECIAL_TEXT.levelDisplay.size,
              fontWeight: SPECIAL_TEXT.levelDisplay.weight,
              background: BRAND.green,
              boxShadow: `${SHADOWS.button} ${BRAND_SHADOWS.green}`,
            }}
          >
            {(profile?.nombre || 'U')[0]?.toUpperCase()}
          </div>

          {/* Name */}
          <h1
            className="font-extrabold text-center"
            style={{
              fontSize: TYPOGRAPHY.display,
              fontWeight: FONT_WEIGHTS.display,
              lineHeight: LINE_HEIGHTS.display,
              color: t.text,
              marginTop: SPACING.md,
              fontFamily: FONTS.heading,
            }}
          >
            {profile?.nombre || 'Usuario'} {profile?.apellido || ''}
          </h1>

          {/* Level badge */}
          <div
            className="flex items-center justify-center"
            style={{
              marginTop: SPACING.sm,
              gap: SPACING.sm,
              padding: `${SPACING.xs}px ${SPACING.lg}px`,
              borderRadius: DIMENSIONS.borderRadiusPill,
              background: `${BRAND.green}18`,
              border: `1px solid ${BRAND.green}30`,
            }}
          >
            <Sparkles style={{ width: DIMENSIONS.iconSm, height: DIMENSIONS.iconSm, color: BRAND.green }} />
            <span style={{
              fontSize: TYPOGRAPHY.caption,
              fontWeight: FONT_WEIGHTS.label,
              color: BRAND.green,
              fontFamily: FONTS.body,
            }}>
              Guardian Nivel {narrativa.nivel.nivel} &middot; {narrativa.nivel.nombre}
            </span>
          </div>

          {/* Join date */}
          {joinDate && (
            <div className="flex items-center" style={{ marginTop: SPACING.sm, gap: SPACING.xs }}>
              <Calendar style={{ width: DIMENSIONS.iconSm - 4, height: DIMENSIONS.iconSm - 4, color: t.textMuted }} />
              <span style={{ fontSize: TYPOGRAPHY.label, fontWeight: FONT_WEIGHTS.label, color: t.textMuted }}>
                Desde {joinDate}
              </span>
            </div>
          )}
        </div>

        {/* XP Bar inside hero */}
        <div style={{ marginTop: SPACING.xl }}>
          <XPBar xp={narrativa.xp} nivel={narrativa.nivel} progress={narrativa.progress} toNext={narrativa.toNext} />
        </div>
      </motion.div>

      {/* ─── 2. STATS ROW ─── */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-4"
        style={{ gap: SPACING.sm }}
      >
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col items-center text-center"
            style={{
              padding: `${SPACING.md}px ${SPACING.xs}px`,
              borderRadius: DIMENSIONS.borderRadius,
              background: t.card,
              border: `1px solid ${t.border}`,
            }}
          >
            <img src={stat.icon} alt="" style={{ width: DIMENSIONS.iconLg, height: DIMENSIONS.iconLg }} />
            <p style={{
              fontSize: SPECIAL_TEXT.statValue.size,
              fontWeight: SPECIAL_TEXT.statValue.weight,
              lineHeight: SPECIAL_TEXT.statValue.lineHeight,
              color: stat.color,
              marginTop: SPACING.xs,
              fontFamily: FONTS.body,
            }}>
              {stat.value}
            </p>
            <p style={{
              fontSize: SPECIAL_TEXT.statLabel.size,
              fontWeight: SPECIAL_TEXT.statLabel.weight,
              lineHeight: SPECIAL_TEXT.statLabel.lineHeight,
              color: t.textMuted,
              marginTop: 2,
              fontFamily: FONTS.body,
            }}>
              {stat.label}
            </p>
          </div>
        ))}
      </motion.div>

      {/* ─── 3. TIMELINE — Diario del Guardian ─── */}
      <motion.div variants={itemVariants}>
        <div className="flex items-center" style={{ gap: SPACING.sm, marginBottom: SPACING.lg }}>
          <img src={icon3dSeedling} alt="" style={{ width: DIMENSIONS.iconMd, height: DIMENSIONS.iconMd }} />
          <h2 style={{
            fontSize: TYPOGRAPHY.heading,
            fontWeight: FONT_WEIGHTS.heading,
            color: t.text,
            fontFamily: FONTS.heading,
          }}>
            Diario del Guardian
          </h2>
        </div>

        <div style={{ position: 'relative', paddingLeft: SPACING['2xl'] + SPACING.sm }}>
          {/* Vertical line */}
          <div style={{
            position: 'absolute',
            left: 13,
            top: 6,
            bottom: 6,
            width: 2,
            borderRadius: 1,
            background: `linear-gradient(to bottom, ${BRAND.green}60, ${t.border})`,
          }} />

          {timelineEvents.length === 0 ? (
            <div style={{
              padding: DIMENSIONS.gapSections,
              borderRadius: DIMENSIONS.borderRadius,
              background: t.card,
              border: `1px solid ${t.border}`,
              textAlign: 'center',
            }}>
              <p style={{ fontSize: TYPOGRAPHY.caption, color: t.textMuted, fontFamily: FONTS.body }}>
                Tu diario esta vacio. Completa misiones y desbloquea logros para escribir tu historia.
              </p>
            </div>
          ) : (
            <motion.div
              style={{ display: 'flex', flexDirection: 'column', gap: SPACING.md }}
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {timelineEvents.map((evento) => {
                const style = EVENT_STYLE[evento.tipo] ?? DEFAULT_EVENT_STYLE;
                return (
                  <motion.div
                    key={evento.id}
                    variants={itemVariants}
                    onClick={() => !evento.leido && marcarLeido.mutate(evento.id)}
                    style={{
                      position: 'relative',
                      padding: DIMENSIONS.cardPadding,
                      borderRadius: DIMENSIONS.borderRadius,
                      background: t.card,
                      border: `1px solid ${evento.leido ? t.border : style.color + '40'}`,
                      cursor: evento.leido ? 'default' : 'pointer',
                      opacity: evento.leido ? 0.75 : 1,
                    }}
                    whileHover={{ scale: 1.01 }}
                    transition={{ duration: 0.2 }}
                  >
                    {/* Timeline dot */}
                    <div style={{
                      position: 'absolute',
                      left: -(SPACING['2xl'] + SPACING.sm) + 6,
                      top: DIMENSIONS.cardPadding + 2,
                      width: 16,
                      height: 16,
                      borderRadius: DIMENSIONS.borderRadiusPill,
                      background: evento.leido ? t.border : style.color,
                      border: `3px solid ${t.card}`,
                      boxShadow: evento.leido ? 'none' : `0 0 0 2px ${style.color}30`,
                    }} />

                    <div className="flex items-start" style={{ gap: SPACING.md }}>
                      <img
                        src={style.icon}
                        alt=""
                        style={{ width: DIMENSIONS.iconMd, height: DIMENSIONS.iconMd, flexShrink: 0, marginTop: 2 }}
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between" style={{ gap: SPACING.sm }}>
                          <p style={{
                            fontSize: TYPOGRAPHY.caption,
                            fontWeight: FONT_WEIGHTS.body,
                            color: t.text,
                            fontFamily: FONTS.body,
                          }}>
                            {evento.titulo}
                          </p>
                          <span style={{
                            fontSize: TYPOGRAPHY.label,
                            fontWeight: FONT_WEIGHTS.label,
                            color: t.textMuted,
                            flexShrink: 0,
                          }}>
                            {getTimeAgo(evento.created_at)}
                          </span>
                        </div>
                        <p style={{
                          fontSize: TYPOGRAPHY.label,
                          color: t.textSecondary,
                          marginTop: 2,
                          lineHeight: LINE_HEIGHTS.body,
                          fontFamily: FONTS.body,
                        }}>
                          {evento.narrativa}
                        </p>
                      </div>
                    </div>

                    {/* Unread indicator */}
                    {!evento.leido && (
                      <div style={{
                        position: 'absolute',
                        top: SPACING.sm,
                        right: SPACING.sm,
                        width: 8,
                        height: 8,
                        borderRadius: DIMENSIONS.borderRadiusPill,
                        background: style.color,
                      }} />
                    )}
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* ─── 4. PLANTA GUARDIANA CARD ─── */}
      <motion.div
        variants={itemVariants}
        style={{
          borderRadius: DIMENSIONS.borderRadius,
          padding: DIMENSIONS.gapSections,
          background: t.card,
          border: `1px solid ${t.border}`,
        }}
      >
        <div className="flex items-center" style={{ gap: SPACING.sm, marginBottom: SPACING.lg }}>
          <img src={icon3dSeedling} alt="" style={{ width: DIMENSIONS.iconMd, height: DIMENSIONS.iconMd }} />
          <h2 style={{
            fontSize: TYPOGRAPHY.heading,
            fontWeight: FONT_WEIGHTS.heading,
            color: t.text,
            fontFamily: FONTS.heading,
          }}>
            Tu PlantaGuardiana
          </h2>
        </div>

        <div className="flex flex-col items-center" style={{ gap: SPACING.lg }}>
          <PlantaGuardiana nivel={narrativa.nivel.nivel} emotion={plantaEmocion} size="lg" />

          {/* Emotion label */}
          <div
            className="flex items-center"
            style={{
              gap: SPACING.xs,
              padding: `${SPACING.xs}px ${SPACING.md}px`,
              borderRadius: DIMENSIONS.borderRadiusPill,
              background: `${BRAND.green}15`,
            }}
          >
            <span style={{
              fontSize: TYPOGRAPHY.caption,
              fontWeight: FONT_WEIGHTS.body,
              color: BRAND.green,
              fontFamily: FONTS.body,
              textTransform: 'capitalize',
            }}>
              {plantaEmocion === 'feliz' ? 'Feliz' :
               plantaEmocion === 'neutral' ? 'Tranquila' :
               plantaEmocion === 'triste' ? 'Triste' :
               plantaEmocion === 'emocionada' ? 'Emocionada' :
               plantaEmocion === 'dormida' ? 'Dormida' :
               plantaEmocion === 'preocupada' ? 'Preocupada' :
               plantaEmocion === 'celebrando' ? 'Celebrando' : plantaEmocion}
            </span>
          </div>

          {/* Health bar */}
          <div style={{ width: '100%', maxWidth: 200 }}>
            <div className="flex items-center justify-between" style={{ marginBottom: SPACING.xs }}>
              <span style={{ fontSize: TYPOGRAPHY.label, fontWeight: FONT_WEIGHTS.label, color: t.textMuted }}>
                Salud
              </span>
              <span style={{ fontSize: TYPOGRAPHY.label, fontWeight: FONT_WEIGHTS.label, color: t.textSecondary }}>
                {economia?.corazones ?? 5}/{economia?.corazones_max ?? 5}
              </span>
            </div>
            <div style={{
              width: '100%',
              height: DIMENSIONS.progressBarHeight,
              background: t.border,
              borderRadius: DIMENSIONS.borderRadiusPill,
              overflow: 'hidden',
            }}>
              <motion.div
                style={{
                  height: '100%',
                  background: BRAND.red,
                  borderRadius: DIMENSIONS.borderRadiusPill,
                }}
                initial={{ width: 0 }}
                animate={{ width: `${((economia?.corazones ?? 5) / (economia?.corazones_max ?? 5)) * 100}%` }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
          </div>
        </div>
      </motion.div>

      {/* ─── 5. QUICK LINKS ─── */}
      <motion.div
        variants={itemVariants}
        style={{ display: 'flex', flexDirection: 'column', gap: SPACING.sm }}
      >
        <motion.button
          onClick={() => navigate('/settings')}
          className="w-full flex items-center font-bold"
          style={{
            gap: SPACING.md,
            padding: `${SPACING.lg}px ${DIMENSIONS.cardPadding}px`,
            borderRadius: DIMENSIONS.borderRadius,
            background: t.card,
            border: `1px solid ${t.border}`,
            color: t.text,
            fontSize: TYPOGRAPHY.body,
            fontWeight: FONT_WEIGHTS.body,
            fontFamily: FONTS.body,
          }}
          whileTap={BUTTON_PRESS}
        >
          <Settings style={{ width: DIMENSIONS.iconMd, height: DIMENSIONS.iconMd, color: t.textSecondary }} />
          Ajustes
        </motion.button>

        <motion.button
          onClick={() => navigate('/settings')}
          className="w-full flex items-center font-bold"
          style={{
            gap: SPACING.md,
            padding: `${SPACING.lg}px ${DIMENSIONS.cardPadding}px`,
            borderRadius: DIMENSIONS.borderRadius,
            background: t.card,
            border: `1px solid ${t.border}`,
            color: t.text,
            fontSize: TYPOGRAPHY.body,
            fontWeight: FONT_WEIGHTS.body,
            fontFamily: FONTS.body,
          }}
          whileTap={BUTTON_PRESS}
        >
          <UserPen style={{ width: DIMENSIONS.iconMd, height: DIMENSIONS.iconMd, color: t.textSecondary }} />
          Editar perfil
        </motion.button>

        <motion.button
          onClick={signOut}
          className="w-full flex items-center font-bold"
          style={{
            gap: SPACING.md,
            padding: `${SPACING.lg}px ${DIMENSIONS.cardPadding}px`,
            borderRadius: DIMENSIONS.borderRadius,
            background: `${BRAND.red}10`,
            border: `1px solid ${BRAND.red}20`,
            color: BRAND.red,
            fontSize: TYPOGRAPHY.body,
            fontWeight: FONT_WEIGHTS.body,
            fontFamily: FONTS.body,
          }}
          whileTap={{ scale: 0.98 }}
        >
          <LogOut style={{ width: DIMENSIONS.iconMd, height: DIMENSIONS.iconMd }} />
          Cerrar sesion
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
