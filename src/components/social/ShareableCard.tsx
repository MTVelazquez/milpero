// ──────────────────────────────────────────────────────────────
// ShareableCard — Beautiful shareable card overlay for WhatsApp
// 5 templates: trivia, achievement, streak, monthly, league
// Uses design tokens for all colors, spacing, and typography.
// ──────────────────────────────────────────────────────────────

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Share2, Trophy, Flame, BarChart3, Crown, Sparkles } from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { getTheme } from '@/lib/theme';
import {
  BRAND,
  BRAND_SHADOWS,
  RARITY as RARITY_COLORS,
  SPACING,
  DIMENSIONS,
  FONTS,
  TYPOGRAPHY,
  FONT_WEIGHTS,
  SHADOWS,
  EASING,
  ANIMATION,
} from '@/lib/tokens';
import type { ShareCardData } from '@/hooks/useShare';

// ── Props ────────────────────────────────────────────────────

export interface ShareableCardProps {
  type: 'trivia' | 'achievement' | 'streak' | 'monthly' | 'league';
  data: ShareCardData;
  onShare: () => void;
  onClose: () => void;
}

// ── Emoji helpers ────────────────────────────────────────────

const TRIVIA_TILE: Record<string, { bg: string; label: string }> = {
  correct: { bg: BRAND.green, label: 'Correcta' },
  wrong: { bg: BRAND.gold, label: 'Incorrecta' },
  timeout: { bg: BRAND.red, label: 'Tiempo' },
};

const RARITY_LABEL: Record<string, string> = {
  common: 'Comun',
  uncommon: 'Poco Comun',
  rare: 'Raro',
  epic: 'Epico',
  legendary: 'Legendario',
};

// ── Shared sub-components ────────────────────────────────────

function CardHeader({ title, icon }: { title: string; icon: React.ReactNode }) {
  return (
    <div
      style={{
        background: `linear-gradient(135deg, ${BRAND.green} 0%, #2E7D32 100%)`,
        padding: `${SPACING.lg}px ${SPACING.xl}px`,
        display: 'flex',
        alignItems: 'center',
        gap: SPACING.sm,
        borderRadius: `${DIMENSIONS.borderRadius}px ${DIMENSIONS.borderRadius}px 0 0`,
      }}
    >
      <div
        style={{
          width: 36,
          height: 36,
          borderRadius: '50%',
          background: 'rgba(255,255,255,0.2)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {icon}
      </div>
      <div>
        <div
          style={{
            fontFamily: FONTS.heading,
            fontSize: TYPOGRAPHY.heading,
            fontWeight: FONT_WEIGHTS.heading,
            color: '#FFFFFF',
            lineHeight: 1.2,
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontFamily: FONTS.body,
            fontSize: TYPOGRAPHY.label,
            fontWeight: FONT_WEIGHTS.label,
            color: 'rgba(255,255,255,0.75)',
            lineHeight: 1.3,
          }}
        >
          SmartGrow
        </div>
      </div>
    </div>
  );
}

function Watermark() {
  return (
    <div
      style={{
        textAlign: 'center',
        padding: `${SPACING.md}px 0`,
        fontFamily: FONTS.body,
        fontSize: TYPOGRAPHY.label,
        fontWeight: FONT_WEIGHTS.label,
        color: 'rgba(255,255,255,0.4)',
        letterSpacing: '0.05em',
      }}
    >
      SmartGrow {'\u2014'} Guardian del Campo
    </div>
  );
}

// ── Card templates ───────────────────────────────────────────

// 1. Trivia Result
function TriviaCard({ data }: { data: ShareCardData & { type: 'trivia' } }) {
  const theme = useAppStore((s) => s.theme);
  const t = getTheme(theme);

  return (
    <>
      <CardHeader
        title={`Trivia Agricola \u{1F331} ${data.score}/${data.total}`}
        icon={<Sparkles size={20} color="#fff" />}
      />
      <div style={{ padding: `${SPACING.xl}px`, background: t.card }}>
        {/* Day number */}
        <div
          style={{
            fontFamily: FONTS.body,
            fontSize: TYPOGRAPHY.caption,
            fontWeight: FONT_WEIGHTS.caption,
            color: t.textSecondary,
            marginBottom: SPACING.md,
            textAlign: 'center',
          }}
        >
          Dia #{data.dayNumber}
        </div>

        {/* Emoji grid as colored tiles */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: SPACING.sm,
            marginBottom: SPACING.lg,
          }}
        >
          {data.results.map((result, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0, rotate: -15 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{
                delay: i * 0.1,
                type: 'spring',
                stiffness: 300,
                damping: 15,
              }}
              style={{
                width: 44,
                height: 44,
                borderRadius: SPACING.sm,
                background: TRIVIA_TILE[result].bg,
                boxShadow: `0 3px 0 ${result === 'correct' ? BRAND_SHADOWS.green : result === 'wrong' ? BRAND_SHADOWS.gold : BRAND_SHADOWS.red}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <span style={{ fontSize: 20 }}>
                {result === 'correct' ? '\u2713' : result === 'wrong' ? '\u2717' : '\u23F1'}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Stats row */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: SPACING.xl,
            fontFamily: FONTS.body,
            fontSize: TYPOGRAPHY.caption,
            fontWeight: FONT_WEIGHTS.body,
            color: t.textSecondary,
          }}
        >
          <span>{'\u23F1\uFE0F'} {data.timeSeconds}s</span>
          <span>{'\uD83D\uDD25'} Racha: {data.streak} dias</span>
        </div>
      </div>
      <div style={{ background: t.card }}>
        <Watermark />
      </div>
    </>
  );
}

// 2. Achievement Unlock
function AchievementCard({ data }: { data: ShareCardData & { type: 'achievement' } }) {
  const theme = useAppStore((s) => s.theme);
  const t = getTheme(theme);
  const rarityColor = RARITY_COLORS[data.rarity] ?? RARITY_COLORS.common;

  return (
    <>
      <CardHeader
        title="Logro Desbloqueado!"
        icon={<Trophy size={20} color="#fff" />}
      />
      <div style={{ padding: `${SPACING.xl}px`, background: t.card, textAlign: 'center' }}>
        {/* Badge icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 12 }}
          style={{
            width: 80,
            height: 80,
            borderRadius: '50%',
            background: `linear-gradient(135deg, ${rarityColor} 0%, ${rarityColor}99 100%)`,
            margin: '0 auto',
            marginBottom: SPACING.lg,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: `0 4px 20px ${rarityColor}40`,
          }}
        >
          <Trophy size={36} color="#fff" />
        </motion.div>

        {/* Achievement name */}
        <div
          style={{
            fontFamily: FONTS.heading,
            fontSize: TYPOGRAPHY.heading,
            fontWeight: FONT_WEIGHTS.heading,
            color: t.text,
            marginBottom: SPACING.xs,
          }}
        >
          {data.name}
        </div>

        {/* Description */}
        <div
          style={{
            fontFamily: FONTS.body,
            fontSize: TYPOGRAPHY.caption,
            fontWeight: FONT_WEIGHTS.caption,
            color: t.textSecondary,
            marginBottom: SPACING.md,
          }}
        >
          {data.description}
        </div>

        {/* Rarity pill */}
        <span
          style={{
            display: 'inline-block',
            padding: `${SPACING.xs}px ${SPACING.md}px`,
            borderRadius: DIMENSIONS.borderRadiusPill,
            background: `${rarityColor}20`,
            color: rarityColor,
            fontFamily: FONTS.body,
            fontSize: TYPOGRAPHY.label,
            fontWeight: FONT_WEIGHTS.label,
          }}
        >
          {RARITY_LABEL[data.rarity] ?? data.rarity}
        </span>

        {/* Date */}
        <div
          style={{
            fontFamily: FONTS.body,
            fontSize: TYPOGRAPHY.label,
            color: t.textMuted,
            marginTop: SPACING.md,
          }}
        >
          {new Date(data.dateEarned).toLocaleDateString('es-MX', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
          })}
        </div>

        {/* Motivational text */}
        <div
          style={{
            fontFamily: FONTS.body,
            fontSize: TYPOGRAPHY.caption,
            fontWeight: FONT_WEIGHTS.body,
            color: BRAND.green,
            marginTop: SPACING.lg,
          }}
        >
          Cada logro te acerca a ser un Guardian del Campo {'\uD83C\uDF3E'}
        </div>
      </div>
      <div style={{ background: t.card }}>
        <Watermark />
      </div>
    </>
  );
}

// 3. Streak Milestone
function StreakCard({ data }: { data: ShareCardData & { type: 'streak' } }) {
  const theme = useAppStore((s) => s.theme);
  const t = getTheme(theme);

  const milestoneText =
    data.days >= 365
      ? 'Un ano completo! Leyenda!'
      : data.days >= 100
        ? 'Triple digitos! Impresionante!'
        : data.days >= 30
          ? 'Un mes completo cuidando el campo!'
          : data.days >= 7
            ? 'Una semana de constancia!'
            : 'El inicio de algo grande!';

  return (
    <>
      <CardHeader
        title={`\u{1F525} ${data.days} dias de racha`}
        icon={<Flame size={20} color="#fff" />}
      />
      <div style={{ padding: `${SPACING.xl}px`, background: t.card, textAlign: 'center' }}>
        {/* Big flame number */}
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 12 }}
          style={{
            fontSize: 64,
            fontFamily: FONTS.heading,
            fontWeight: 800,
            color: BRAND.orange,
            lineHeight: 1,
            marginBottom: SPACING.xs,
          }}
        >
          {data.days}
        </motion.div>
        <div
          style={{
            fontFamily: FONTS.body,
            fontSize: TYPOGRAPHY.body,
            fontWeight: FONT_WEIGHTS.heading,
            color: t.text,
            marginBottom: SPACING.lg,
          }}
        >
          dias seguidos
        </div>

        {/* PlantaGuardiana state */}
        <div
          style={{
            display: 'inline-block',
            padding: `${SPACING.sm}px ${SPACING.lg}px`,
            borderRadius: DIMENSIONS.borderRadiusPill,
            background: `${BRAND.green}15`,
            fontFamily: FONTS.body,
            fontSize: TYPOGRAPHY.caption,
            fontWeight: FONT_WEIGHTS.body,
            color: BRAND.green,
            marginBottom: SPACING.lg,
          }}
        >
          {'\uD83C\uDF31'} PlantaGuardiana esta {data.plantaState}
        </div>

        {/* Motivational text */}
        <div
          style={{
            fontFamily: FONTS.body,
            fontSize: TYPOGRAPHY.caption,
            fontWeight: FONT_WEIGHTS.caption,
            color: t.textSecondary,
          }}
        >
          {milestoneText}
        </div>
      </div>
      <div style={{ background: t.card }}>
        <Watermark />
      </div>
    </>
  );
}

// 4. Monthly Report
function MonthlyReportCard({ data }: { data: ShareCardData & { type: 'monthly' } }) {
  const theme = useAppStore((s) => s.theme);
  const t = getTheme(theme);

  const stats = [
    { icon: '\u{1F3AF}', label: 'Misiones', value: data.missionsCompleted },
    { icon: '\u2B50', label: 'XP', value: data.xpEarned.toLocaleString() },
    { icon: '\u{1F6A8}', label: 'Alertas', value: data.alertsResolved },
    { icon: '\u{1F525}', label: 'Mejor racha', value: `${data.streakBest}d` },
  ];

  return (
    <>
      <CardHeader
        title={`Resumen de ${data.month}`}
        icon={<BarChart3 size={20} color="#fff" />}
      />
      <div style={{ padding: `${SPACING.xl}px`, background: t.card }}>
        {/* Stats grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: SPACING.md,
            marginBottom: SPACING.xl,
          }}
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              style={{
                background: theme === 'dark' ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.03)',
                borderRadius: DIMENSIONS.borderRadius / 2,
                padding: SPACING.md,
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: 22, marginBottom: SPACING.xs }}>{stat.icon}</div>
              <div
                style={{
                  fontFamily: FONTS.heading,
                  fontSize: TYPOGRAPHY.heading,
                  fontWeight: FONT_WEIGHTS.heading,
                  color: t.text,
                  lineHeight: 1.1,
                }}
              >
                {stat.value}
              </div>
              <div
                style={{
                  fontFamily: FONTS.body,
                  fontSize: TYPOGRAPHY.label,
                  fontWeight: FONT_WEIGHTS.label,
                  color: t.textMuted,
                  marginTop: 2,
                }}
              >
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Level progress */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: SPACING.md,
            padding: `${SPACING.md}px ${SPACING.lg}px`,
            borderRadius: DIMENSIONS.borderRadius / 2,
            background: `${BRAND.green}12`,
          }}
        >
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: '50%',
              background: BRAND.green,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: FONTS.heading,
              fontSize: TYPOGRAPHY.heading,
              fontWeight: 800,
              color: '#fff',
              flexShrink: 0,
            }}
          >
            {data.level}
          </div>
          <div>
            <div
              style={{
                fontFamily: FONTS.body,
                fontSize: TYPOGRAPHY.caption,
                fontWeight: FONT_WEIGHTS.heading,
                color: t.text,
              }}
            >
              Nivel {data.level} {'\u2014'} {data.levelName}
            </div>
            <div
              style={{
                fontFamily: FONTS.body,
                fontSize: TYPOGRAPHY.label,
                color: t.textMuted,
              }}
            >
              Guardian del Campo
            </div>
          </div>
        </div>
      </div>
      <div style={{ background: t.card }}>
        <Watermark />
      </div>
    </>
  );
}

// 5. League Promotion
function LeaguePromotionCard({ data }: { data: ShareCardData & { type: 'league' } }) {
  const theme = useAppStore((s) => s.theme);
  const t = getTheme(theme);

  return (
    <>
      <CardHeader
        title="Promocion de Liga!"
        icon={<Crown size={20} color="#fff" />}
      />
      <div style={{ padding: `${SPACING.xl}px`, background: t.card, textAlign: 'center' }}>
        {/* Big league badge */}
        <motion.div
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 250, damping: 12 }}
          style={{
            width: 90,
            height: 90,
            borderRadius: '50%',
            background: `linear-gradient(135deg, ${BRAND.gold} 0%, ${BRAND.orange} 100%)`,
            margin: '0 auto',
            marginBottom: SPACING.lg,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: `0 6px 24px ${BRAND.gold}40`,
          }}
        >
          <Crown size={40} color="#fff" />
        </motion.div>

        <div
          style={{
            fontFamily: FONTS.heading,
            fontSize: TYPOGRAPHY.display,
            fontWeight: FONT_WEIGHTS.display,
            color: t.text,
            marginBottom: SPACING.xs,
          }}
        >
          Liga {data.leagueName}
        </div>

        <div
          style={{
            fontFamily: FONTS.body,
            fontSize: TYPOGRAPHY.caption,
            fontWeight: FONT_WEIGHTS.caption,
            color: t.textSecondary,
            marginBottom: SPACING.lg,
          }}
        >
          Subi desde Liga {data.previousLeague}
        </div>

        {/* Rank pill */}
        <span
          style={{
            display: 'inline-block',
            padding: `${SPACING.sm}px ${SPACING.lg}px`,
            borderRadius: DIMENSIONS.borderRadiusPill,
            background: `${BRAND.gold}20`,
            fontFamily: FONTS.body,
            fontSize: TYPOGRAPHY.caption,
            fontWeight: FONT_WEIGHTS.heading,
            color: BRAND.gold,
          }}
        >
          #{data.rank} de {data.cohortSize} guardianes
        </span>
      </div>
      <div style={{ background: t.card }}>
        <Watermark />
      </div>
    </>
  );
}

// ── Template router ──────────────────────────────────────────

function CardContent({ type, data }: { type: ShareableCardProps['type']; data: ShareCardData }) {
  switch (type) {
    case 'trivia':
      return <TriviaCard data={data as ShareCardData & { type: 'trivia' }} />;
    case 'achievement':
      return <AchievementCard data={data as ShareCardData & { type: 'achievement' }} />;
    case 'streak':
      return <StreakCard data={data as ShareCardData & { type: 'streak' }} />;
    case 'monthly':
      return <MonthlyReportCard data={data as ShareCardData & { type: 'monthly' }} />;
    case 'league':
      return <LeaguePromotionCard data={data as ShareCardData & { type: 'league' }} />;
    default:
      return null;
  }
}

// ── Main component ───────────────────────────────────────────

export function ShareableCard({ type, data, onShare, onClose }: ShareableCardProps) {
  const theme = useAppStore((s) => s.theme);
  const t = getTheme(theme);

  return (
    <AnimatePresence>
      <motion.div
        key="shareable-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: ANIMATION.fast / 1000 }}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 9999,
          background: 'rgba(0,0,0,0.6)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: SPACING.lg,
        }}
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.85, opacity: 0, y: 30 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.85, opacity: 0, y: 30 }}
          transition={{
            type: 'spring',
            stiffness: 300,
            damping: 22,
          }}
          onClick={(e) => e.stopPropagation()}
          style={{
            width: '100%',
            maxWidth: 360,
            borderRadius: DIMENSIONS.borderRadius,
            overflow: 'hidden',
            boxShadow: '0 24px 64px rgba(0,0,0,0.3)',
            background: t.card,
          }}
        >
          {/* Card content */}
          <CardContent type={type} data={data} />

          {/* Action buttons */}
          <div
            style={{
              display: 'flex',
              gap: SPACING.sm,
              padding: `${SPACING.md}px ${SPACING.xl}px ${SPACING.xl}px`,
              background: t.card,
            }}
          >
            {/* Share button */}
            <button
              onClick={onShare}
              style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: SPACING.sm,
                height: DIMENSIONS.buttonPrimary,
                borderRadius: DIMENSIONS.borderRadius,
                border: 'none',
                cursor: 'pointer',
                fontFamily: FONTS.body,
                fontSize: TYPOGRAPHY.body,
                fontWeight: FONT_WEIGHTS.heading,
                color: '#FFFFFF',
                background: BRAND.green,
                boxShadow: `${SHADOWS.button} ${BRAND_SHADOWS.green}`,
                transition: `transform ${ANIMATION.fast}ms ${EASING.default}`,
              }}
            >
              <Share2 size={DIMENSIONS.iconSm} />
              Compartir
            </button>

            {/* Close button */}
            <button
              onClick={onClose}
              style={{
                width: DIMENSIONS.buttonPrimary,
                height: DIMENSIONS.buttonPrimary,
                borderRadius: DIMENSIONS.borderRadius,
                border: `1px solid ${t.border}`,
                background: 'transparent',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: t.textSecondary,
                flexShrink: 0,
              }}
            >
              <X size={DIMENSIONS.iconMd} />
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default ShareableCard;
