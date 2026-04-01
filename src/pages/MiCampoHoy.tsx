import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PlantaGuardiana } from '@/components/gamificacion/PlantaGuardiana';
import { XPBar } from '@/components/gamificacion/XPBar';
import { AlertBriefingCard } from '@/components/briefing/AlertBriefingCard';
import { useNarrativa } from '@/hooks/useNarrativa';
import { useAlertas } from '@/hooks/useAlertas';
import { useParcelas } from '@/hooks/useParcelas';
import { useMisiones } from '@/hooks/useMisiones';
import { useEconomia } from '@/hooks/useEconomia';
import { useTablaClasificacion } from '@/hooks/useTablaClasificacion';
import { useAuth } from '@/contexts/AuthContext';
import { icon3dFire, icon3dTrophy, icon3dStar } from '@/assets/icons';
import { getPlantaEmocion } from '@/lib/plantaEmotionEngine';
import { formatXP } from '@/lib/xpConfig';
import { useAppStore } from '@/lib/store';
import { getTheme } from '@/lib/theme';
import { BRAND, SPACING, DIMENSIONS, TYPOGRAPHY, SHADOWS, ANIMATION, BRAND_SHADOWS, ALERT_SEVERITY, BUTTON_PRESS, EASING } from '@/lib/tokens';

/* ─── Stagger animation container ─── */
const staggerContainer = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const fadeSlideUp = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: ANIMATION.normal / 1000, ease: [0.16, 1, 0.3, 1] },
  },
};

/* ─── Card wrapper with consistent styling ─── */
function Card({ children, style, onClick }: {
  children: React.ReactNode;
  style?: React.CSSProperties;
  onClick?: () => void;
}) {
  const t = getTheme(useAppStore((s) => s.theme));
  return (
    <motion.div
      variants={fadeSlideUp}
      onClick={onClick}
      style={{
        padding: DIMENSIONS.cardPadding,
        borderRadius: DIMENSIONS.borderRadius,
        background: t.card,
        border: `1px solid ${t.border}`,
        boxShadow: SHADOWS.cardSubtle,
        cursor: onClick ? 'pointer' : undefined,
        ...style,
      }}
    >
      {children}
    </motion.div>
  );
}

/* ─── Time-appropriate greeting ─── */
function getTimeGreeting(): { greeting: string; emoji: string } {
  const hour = new Date().getHours();
  if (hour < 12) return { greeting: 'Buenos días', emoji: '🌱' };
  if (hour < 18) return { greeting: 'Buenas tardes', emoji: '🌿' };
  return { greeting: 'Buenas noches', emoji: '🌙' };
}

/* ─── Severity helpers ─── */
function getSeverityColor(sev: string): string {
  if (sev === 'alta') return ALERT_SEVERITY.alta;
  if (sev === 'media') return ALERT_SEVERITY.media;
  return BRAND.green;
}

function getSeverityLabel(sev: string): string {
  if (sev === 'alta') return 'Críticas';
  if (sev === 'media') return 'Atención';
  return 'Normal';
}

/* ─── Weekly Streak ─── */
function WeekStreak({ days }: { days: number }) {
  const t = getTheme(useAppStore((s) => s.theme));
  const labels = ['L', 'M', 'Mi', 'J', 'V', 'S', 'D'];
  const today = new Date().getDay();
  const todayIdx = today === 0 ? 6 : today - 1;
  return (
    <div className="flex items-center justify-between w-full max-w-xs mx-auto">
      {labels.map((l, i) => {
        const done = i <= todayIdx && days > 0;
        const isToday = i === todayIdx;
        return (
          <div key={l} className="flex flex-col items-center" style={{ gap: SPACING.xs }}>
            <div
              className="h-10 w-10 rounded-full flex items-center justify-center font-extrabold"
              style={{
                fontSize: TYPOGRAPHY.caption,
                background: done ? BRAND.orange : t.border,
                color: done ? 'white' : t.textMuted,
                border: isToday ? `3px solid ${BRAND.orange}` : 'none',
              }}
            >
              {done ? '✓' : l}
            </div>
            <span className="text-[10px] font-bold" style={{ color: isToday ? BRAND.orange : t.textMuted }}>
              {l}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export default function MiCampoHoy() {
  const navigate = useNavigate();
  const t = getTheme(useAppStore((s) => s.theme));
  const { profile } = useAuth();
  const narrativa = useNarrativa();
  const { alertasActivas } = useAlertas();
  const { parcelas } = useParcelas();
  const { diarias } = useMisiones();
  const { economia, canSpin } = useEconomia();
  const { ranking } = useTablaClasificacion('semanal');

  const urgentAlerts = alertasActivas?.filter((a) => a.severidad === 'alta' || a.severidad === 'media') ?? [];
  const greenAlerts = alertasActivas?.filter((a) => a.severidad === 'baja') ?? [];
  const pendingMissions = diarias?.filter((m) => m.estado !== 'completada' && m.progreso < m.meta) ?? [];
  const allDailyDone = narrativa.diariasTotal > 0 && narrativa.diariasCompletas >= narrativa.diariasTotal;
  const parcelaMap = new Map(parcelas?.map((p) => [p.id, p.nombre]) ?? []);

  const plantaEmocion = getPlantaEmocion({
    corazones: economia?.corazones ?? 5,
    corazonesMax: economia?.corazones_max ?? 5,
    alertasActivas: urgentAlerts.length,
    rachaDias: narrativa.racha,
    misionesCompletas: narrativa.diariasCompletas ?? 0,
    misionesTotal: narrativa.diariasTotal,
    horaDelDia: new Date().getHours(),
    recentLevelUp: false,
    recentXP: false,
  });

  const { greeting: timeGreeting, emoji: timeEmoji } = getTimeGreeting();
  const userName = profile?.nombre || 'Guardián';

  // Alert summary counts
  const altaCount = alertasActivas?.filter((a) => a.severidad === 'alta').length ?? 0;
  const mediaCount = alertasActivas?.filter((a) => a.severidad === 'media').length ?? 0;
  const bajaCount = greenAlerts.length;

  // AI briefing message
  const briefingMessage = urgentAlerts.length > 0
    ? `Tienes ${urgentAlerts.length} alerta${urgentAlerts.length > 1 ? 's' : ''} que requieren atención. Revisa tus parcelas para mantener tu campo en óptimas condiciones.`
    : pendingMissions.length > 0
      ? `Tu campo está en buen estado. Completa tus misiones del día para ganar XP y fortalecer a tu PlantaGuardiana.`
      : `¡Todo en orden! Tu campo está saludable y tus misiones están al día. Sigue así, Guardián.`;

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="show"
      style={{ display: 'flex', flexDirection: 'column', gap: DIMENSIONS.gapCards }}
    >
      {/* ── 1. Morning Greeting ── */}
      <motion.div variants={fadeSlideUp} className="text-center" style={{ paddingTop: SPACING.sm }}>
        <p style={{ fontSize: TYPOGRAPHY.display, color: t.text, fontWeight: 800, lineHeight: 1.2 }}>
          {timeEmoji} {timeGreeting}, {userName}
        </p>
        <p style={{ fontSize: TYPOGRAPHY.body, color: t.textSecondary, fontWeight: 600, marginTop: SPACING.xs }}>
          {narrativa.companionMessage}
        </p>
      </motion.div>

      {/* ── 2. Weather Card (compact) ── */}
      <Card>
        <div className="flex items-center justify-between">
          <div className="flex items-center" style={{ gap: SPACING.md }}>
            <span style={{ fontSize: 28 }}>☀️</span>
            <div>
              <p style={{ fontSize: TYPOGRAPHY.body, fontWeight: 700, color: t.text }}>Clima hoy</p>
              <p style={{ fontSize: TYPOGRAPHY.caption, color: t.textSecondary }}>
                Consulta condiciones de tus parcelas
              </p>
            </div>
          </div>
          <motion.button
            onClick={() => navigate('/alerts')}
            className="flex items-center justify-center"
            style={{
              minWidth: DIMENSIONS.minTouchTarget,
              minHeight: DIMENSIONS.minTouchTarget,
              borderRadius: DIMENSIONS.borderRadiusPill,
              background: BRAND.blue,
              color: 'white',
              fontSize: TYPOGRAPHY.caption,
              fontWeight: 700,
              padding: `${SPACING.sm}px ${SPACING.lg}px`,
              boxShadow: `${SHADOWS.badge} ${BRAND_SHADOWS.blue}`,
            }}
            whileTap={BUTTON_PRESS}
          >
            Ver →
          </motion.button>
        </div>
      </Card>

      {/* ── 3. Alert Summary — red/yellow/green status ── */}
      <Card onClick={() => navigate('/alerts')} style={{ cursor: 'pointer' }}>
        <div className="flex items-center justify-between" style={{ marginBottom: SPACING.sm }}>
          <p style={{ fontSize: TYPOGRAPHY.body, fontWeight: 700, color: t.text }}>Estado del campo</p>
          <span style={{ fontSize: TYPOGRAPHY.caption, color: BRAND.blue, fontWeight: 700 }}>Ver alertas →</span>
        </div>
        <div className="flex items-center" style={{ gap: SPACING.md }}>
          {/* Red */}
          <div
            className="flex items-center justify-center"
            style={{
              flex: 1,
              padding: `${SPACING.sm}px ${SPACING.md}px`,
              borderRadius: DIMENSIONS.borderRadius,
              background: altaCount > 0 ? `${ALERT_SEVERITY.alta}18` : `${t.border}`,
              minHeight: DIMENSIONS.minTouchTarget,
            }}
          >
            <span style={{ fontSize: 18, marginRight: SPACING.xs }}>🔴</span>
            <span style={{ fontSize: TYPOGRAPHY.heading, fontWeight: 800, color: altaCount > 0 ? ALERT_SEVERITY.alta : t.textMuted }}>
              {altaCount}
            </span>
          </div>
          {/* Yellow */}
          <div
            className="flex items-center justify-center"
            style={{
              flex: 1,
              padding: `${SPACING.sm}px ${SPACING.md}px`,
              borderRadius: DIMENSIONS.borderRadius,
              background: mediaCount > 0 ? `${ALERT_SEVERITY.media}18` : `${t.border}`,
              minHeight: DIMENSIONS.minTouchTarget,
            }}
          >
            <span style={{ fontSize: 18, marginRight: SPACING.xs }}>🟡</span>
            <span style={{ fontSize: TYPOGRAPHY.heading, fontWeight: 800, color: mediaCount > 0 ? ALERT_SEVERITY.media : t.textMuted }}>
              {mediaCount}
            </span>
          </div>
          {/* Green */}
          <div
            className="flex items-center justify-center"
            style={{
              flex: 1,
              padding: `${SPACING.sm}px ${SPACING.md}px`,
              borderRadius: DIMENSIONS.borderRadius,
              background: `${BRAND.green}18`,
              minHeight: DIMENSIONS.minTouchTarget,
            }}
          >
            <span style={{ fontSize: 18, marginRight: SPACING.xs }}>🟢</span>
            <span style={{ fontSize: TYPOGRAPHY.heading, fontWeight: 800, color: BRAND.green }}>
              {bajaCount || (parcelas?.length ?? 0)}
            </span>
          </div>
        </div>
      </Card>

      {/* ── 4. Daily Missions — up to 3 with XP + progress ── */}
      <motion.div variants={fadeSlideUp}>
        <div className="flex items-center justify-between" style={{ marginBottom: SPACING.sm }}>
          <p style={{ fontSize: TYPOGRAPHY.heading, fontWeight: 800, color: t.text }}>Misiones del día</p>
          <span
            onClick={() => navigate('/misiones')}
            style={{ fontSize: TYPOGRAPHY.caption, color: BRAND.blue, fontWeight: 700, cursor: 'pointer', minHeight: DIMENSIONS.minTouchTarget, display: 'flex', alignItems: 'center' }}
          >
            Ver todas →
          </span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: SPACING.sm }}>
          {(diarias ?? []).slice(0, 3).map((mision) => {
            const isDone = mision.estado === 'completada';
            const progressPct = mision.meta > 0 ? Math.min((mision.progreso / mision.meta) * 100, 100) : 0;
            return (
              <motion.div
                key={mision.id}
                variants={fadeSlideUp}
                onClick={() => !isDone && navigate('/misiones')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: SPACING.md,
                  padding: DIMENSIONS.cardPadding,
                  borderRadius: DIMENSIONS.borderRadius,
                  background: t.card,
                  border: `1px solid ${isDone ? BRAND.green : t.border}`,
                  boxShadow: SHADOWS.cardSubtle,
                  cursor: isDone ? 'default' : 'pointer',
                  opacity: isDone ? 0.7 : 1,
                  minHeight: DIMENSIONS.minTouchTarget,
                }}
              >
                {/* Mission icon */}
                <div
                  className="flex items-center justify-center shrink-0"
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: DIMENSIONS.borderRadius,
                    background: isDone ? `${BRAND.green}22` : `${BRAND.blue}18`,
                    fontSize: 20,
                  }}
                >
                  {isDone ? '✅' : (mision.definicion?.icono || '⚡')}
                </div>

                {/* Mission info */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{
                    fontSize: TYPOGRAPHY.body,
                    fontWeight: 700,
                    color: t.text,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}>
                    {mision.definicion?.nombre || 'Misión'}
                  </p>
                  {/* Progress bar */}
                  <div
                    className="rounded-full overflow-hidden"
                    style={{ height: DIMENSIONS.progressBarMiniHeight, background: t.border, marginTop: SPACING.xs }}
                  >
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${progressPct}%`,
                        background: isDone ? BRAND.green : BRAND.blue,
                        transition: `width ${ANIMATION.normal}ms`,
                      }}
                    />
                  </div>
                  <p style={{ fontSize: TYPOGRAPHY.label, color: t.textMuted, marginTop: 2, fontWeight: 600 }}>
                    {mision.progreso}/{mision.meta}
                  </p>
                </div>

                {/* XP reward badge */}
                <div
                  className="flex items-center shrink-0"
                  style={{
                    gap: SPACING.xs,
                    padding: `${SPACING.xs}px ${SPACING.sm}px`,
                    borderRadius: DIMENSIONS.borderRadiusPill,
                    background: `${BRAND.gold}22`,
                  }}
                >
                  <img src={icon3dStar} alt="" style={{ width: DIMENSIONS.iconSm, height: DIMENSIONS.iconSm }} />
                  <span style={{ fontSize: TYPOGRAPHY.label, fontWeight: 700, color: BRAND.gold }}>
                    +{mision.definicion?.xp_recompensa ?? 0}
                  </span>
                </div>
              </motion.div>
            );
          })}
          {(!diarias || diarias.length === 0) && (
            <div
              style={{
                padding: DIMENSIONS.cardPadding,
                borderRadius: DIMENSIONS.borderRadius,
                background: t.card,
                border: `1px solid ${t.border}`,
                textAlign: 'center',
              }}
            >
              <p style={{ fontSize: TYPOGRAPHY.body, color: t.textMuted, fontWeight: 600 }}>
                No hay misiones activas hoy
              </p>
            </div>
          )}
        </div>
      </motion.div>

      {/* ── 5. PlantaGuardiana Status ── */}
      <Card>
        <div className="flex items-center" style={{ gap: SPACING.lg }}>
          <div className="shrink-0">
            <PlantaGuardiana nivel={narrativa.nivel.nivel} emotion={plantaEmocion} size="md" />
          </div>
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: TYPOGRAPHY.body, fontWeight: 700, color: t.text }}>
              Tu PlantaGuardiana
            </p>
            <p style={{ fontSize: TYPOGRAPHY.caption, color: t.textSecondary, marginTop: SPACING.xs }}>
              {plantaEmocion === 'happy' ? '¡Se siente genial! Sigue así.' :
                plantaEmocion === 'proud' ? '¡Está orgullosa de tu progreso!' :
                  plantaEmocion === 'sad' ? 'Necesita tu atención hoy.' :
                    plantaEmocion === 'worried' ? 'Hay alertas que resolver.' :
                      plantaEmocion === 'sleeping' ? 'Descansando por ahora.' :
                        plantaEmocion === 'celebrating' ? '¡Está celebrando contigo!' :
                          'Esperando tu patrulla matutina.'}
            </p>
            <div className="flex items-center" style={{ gap: SPACING.sm, marginTop: SPACING.sm }}>
              <span style={{
                fontSize: TYPOGRAPHY.label,
                fontWeight: 700,
                color: 'white',
                background: BRAND.green,
                padding: `${SPACING.xs}px ${SPACING.sm}px`,
                borderRadius: DIMENSIONS.borderRadiusPill,
              }}>
                Nivel {narrativa.nivel.nivel}
              </span>
              <span style={{
                fontSize: TYPOGRAPHY.label,
                fontWeight: 700,
                color: t.textSecondary,
              }}>
                {narrativa.nivel.nivel_nombre || 'Guardián'}
              </span>
            </div>
          </div>
        </div>
      </Card>

      {/* ── 6. Quick Stats — streak, XP, coins, level progress ── */}
      <Card>
        <div className="flex items-center justify-between" style={{ marginBottom: SPACING.md }}>
          <div className="flex items-center" style={{ gap: SPACING.sm }}>
            <motion.img
              src={icon3dFire}
              alt=""
              style={{ width: DIMENSIONS.iconMd, height: DIMENSIONS.iconMd }}
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            <span style={{ fontSize: TYPOGRAPHY.heading, fontWeight: 800, color: BRAND.orange }}>
              {narrativa.racha} {narrativa.racha === 1 ? 'día' : 'días'}
            </span>
          </div>
          <div className="flex items-center" style={{ gap: SPACING.lg }}>
            {/* XP today */}
            <div className="flex items-center" style={{ gap: SPACING.xs }}>
              <img src={icon3dStar} alt="" style={{ width: DIMENSIONS.iconSm, height: DIMENSIONS.iconSm }} />
              <span style={{ fontSize: TYPOGRAPHY.caption, fontWeight: 700, color: BRAND.gold }}>
                {formatXP(narrativa.xp)}
              </span>
            </div>
            {/* Coins */}
            <div className="flex items-center" style={{ gap: SPACING.xs }}>
              <span style={{ fontSize: 16 }}>💰</span>
              <span style={{ fontSize: TYPOGRAPHY.caption, fontWeight: 700, color: t.text }}>
                {economia?.monedas ?? 0}
              </span>
            </div>
          </div>
        </div>

        {/* Week streak */}
        <WeekStreak days={narrativa.racha} />

        {/* Level progress bar */}
        <div style={{ marginTop: SPACING.md }}>
          <XPBar xp={narrativa.xp} nivel={narrativa.nivel} progress={narrativa.progress} toNext={narrativa.toNext} />
        </div>

        {/* Daily mission progress */}
        {narrativa.diariasTotal > 0 && (
          <div style={{ marginTop: SPACING.md }}>
            <div className="flex items-center justify-between" style={{ marginBottom: SPACING.xs }}>
              <span style={{ fontSize: TYPOGRAPHY.caption, fontWeight: 600, color: t.textSecondary }}>Misiones completadas</span>
              <span style={{ fontSize: TYPOGRAPHY.caption, fontWeight: 800, color: BRAND.green }}>
                {narrativa.diariasCompletas}/{narrativa.diariasTotal}
              </span>
            </div>
            <div className="rounded-full overflow-hidden" style={{ height: DIMENSIONS.progressBarHeight, background: t.border }}>
              <div
                className="h-full rounded-full"
                style={{
                  background: BRAND.green,
                  width: `${(narrativa.diariasCompletas / narrativa.diariasTotal) * 100}%`,
                  transition: `width ${ANIMATION.normal}ms`,
                }}
              />
            </div>
            {allDailyDone && (
              <p className="text-center" style={{ fontSize: TYPOGRAPHY.caption, fontWeight: 700, color: BRAND.green, marginTop: SPACING.xs }}>
                ¡Todas completadas!
              </p>
            )}
          </div>
        )}
      </Card>

      {/* ── 7. Briefing Card — AI morning summary ── */}
      <Card>
        <div className="flex items-center" style={{ gap: SPACING.sm, marginBottom: SPACING.sm }}>
          <span style={{ fontSize: 20 }}>🤖</span>
          <p style={{ fontSize: TYPOGRAPHY.body, fontWeight: 700, color: t.text }}>Reporte matutino</p>
        </div>
        <p style={{ fontSize: TYPOGRAPHY.caption, fontWeight: 600, color: t.textSecondary, lineHeight: 1.5 }}>
          {briefingMessage}
        </p>
      </Card>

      {/* ── Urgent Alert Cards (if any) ── */}
      {urgentAlerts.length > 0 && (
        <motion.div variants={fadeSlideUp} style={{ display: 'flex', flexDirection: 'column', gap: SPACING.sm }}>
          <p style={{ fontSize: TYPOGRAPHY.heading, fontWeight: 800, color: t.text }}>Alertas urgentes</p>
          {urgentAlerts.slice(0, 3).map((alerta) => (
            <AlertBriefingCard
              key={alerta.id}
              alerta={alerta}
              parcelaNombre={alerta.parcela_id ? parcelaMap.get(alerta.parcela_id) : undefined}
            />
          ))}
          {urgentAlerts.length > 3 && (
            <motion.button
              onClick={() => navigate('/alerts')}
              style={{
                width: '100%',
                textAlign: 'center',
                fontWeight: 700,
                color: BRAND.blue,
                fontSize: TYPOGRAPHY.caption,
                padding: `${SPACING.sm}px 0`,
                minHeight: DIMENSIONS.minTouchTarget,
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
              }}
              whileTap={BUTTON_PRESS}
            >
              Ver {urgentAlerts.length - 3} alertas más →
            </motion.button>
          )}
        </motion.div>
      )}

      {/* ── CTA Button ── */}
      <motion.div variants={fadeSlideUp}>
        <motion.button
          onClick={() => {
            if (pendingMissions.length > 0) return navigate('/misiones');
            if (allDailyDone && canSpin) return window.dispatchEvent(new CustomEvent('sg:ruleta'));
            return navigate('/explorar');
          }}
          className="w-full text-white text-lg font-extrabold uppercase tracking-wide"
          style={{
            padding: `${SPACING.lg}px`,
            background: urgentAlerts.length > 0 ? ALERT_SEVERITY.alta : pendingMissions.length > 0 ? BRAND.green : BRAND.blue,
            boxShadow: `${SHADOWS.button} ${urgentAlerts.length > 0 ? ALERT_SEVERITY.altaShadow : pendingMissions.length > 0 ? BRAND_SHADOWS.green : BRAND_SHADOWS.blue}`,
            borderRadius: DIMENSIONS.borderRadius,
            minHeight: DIMENSIONS.buttonPrimary,
            border: 'none',
            cursor: 'pointer',
          }}
          whileTap={BUTTON_PRESS}
        >
          {pendingMissions.length > 0
            ? 'Empezar misión del día'
            : allDailyDone && canSpin
              ? '¡Gira la Cosecha del Día!'
              : 'Revisar mi campo'}
        </motion.button>
      </motion.div>

      {/* ── Ruleta bonus button ── */}
      {allDailyDone && canSpin && pendingMissions.length === 0 && (
        <motion.div variants={fadeSlideUp}>
          <motion.button
            onClick={() => window.dispatchEvent(new CustomEvent('sg:ruleta'))}
            className="w-full text-white text-lg font-extrabold uppercase tracking-wide"
            style={{
              padding: `${SPACING.lg}px`,
              background: BRAND.purple,
              boxShadow: `${SHADOWS.button} ${BRAND_SHADOWS.purple}`,
              borderRadius: DIMENSIONS.borderRadius,
              minHeight: DIMENSIONS.buttonPrimary,
              border: 'none',
              cursor: 'pointer',
            }}
            whileTap={BUTTON_PRESS}
          >
            ¡Gira la Cosecha del Día!
          </motion.button>
        </motion.div>
      )}
    </motion.div>
  );
}
