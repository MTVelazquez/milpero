import { useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Trophy, Zap, Share2, ChevronRight, Flame, CheckCircle2, XCircle, Sprout } from 'lucide-react';
import { getTheme } from '@/lib/theme';
import { useAppStore } from '@/lib/store';
import {
  BRAND,
  BRAND_SHADOWS,
  SPACING,
  DIMENSIONS,
  TYPOGRAPHY,
  FONT_WEIGHTS,
  FONTS,
  SHADOWS,
  ANIMATION,
  EASING,
  BUTTON_PRESS,
} from '@/lib/tokens';
import { useTrivia, type TriviaQuestion } from '@/hooks/useTrivia';

// ── Sample Question Bank (10 from CONTENT_TRIVIA.md) ──────────

export const SAMPLE_QUESTIONS: TriviaQuestion[] = [
  {
    id: 'C-N01',
    pregunta: '¿Cuál es el cultivo de cítricos más producido en Nuevo León?',
    opciones: ['Toronja', 'Naranja', 'Limón', 'Mandarina'],
    respuestaCorrecta: 1,
    explicacion: 'Nuevo León es uno de los principales productores de naranja en México, especialmente en la región citrícola de Montemorelos, Allende y General Terán.',
    categoria: 'CULTIVOS',
    dificultad: 'novato',
  },
  {
    id: 'C-N02',
    pregunta: '¿En qué temporada se siembra el maíz de temporal en México?',
    opciones: ['Enero-febrero', 'Mayo-junio', 'Septiembre-octubre', 'Diciembre-enero'],
    respuestaCorrecta: 1,
    explicacion: 'El maíz de temporal se siembra con las primeras lluvias, típicamente entre mayo y junio, para aprovechar la humedad de la temporada de lluvias.',
    categoria: 'CULTIVOS',
    dificultad: 'novato',
  },
  {
    id: 'S-N01',
    pregunta: '¿Cuál es el rango de pH ideal para la mayoría de los cultivos?',
    opciones: ['3.0-4.5', '6.0-7.0', '8.5-9.5', '10.0-11.0'],
    respuestaCorrecta: 1,
    explicacion: 'Un pH entre 6.0 y 7.0 permite la mayor disponibilidad de nutrientes para las plantas.',
    categoria: 'SUELO',
    dificultad: 'novato',
  },
  {
    id: 'S-N02',
    pregunta: '¿Qué tipo de suelo retiene más agua?',
    opciones: ['Arenoso', 'Arcilloso', 'Pedregoso', 'Gravoso'],
    respuestaCorrecta: 1,
    explicacion: 'El suelo arcilloso tiene partículas muy finas que retienen agua con fuerza.',
    categoria: 'SUELO',
    dificultad: 'novato',
  },
  {
    id: 'C-N07',
    pregunta: '¿Cuál es la variedad de aguacate más cultivada en México?',
    opciones: ['Fuerte', 'Hass', 'Criollo', 'Bacon'],
    respuestaCorrecta: 1,
    explicacion: 'El aguacate Hass domina la producción mexicana por su piel gruesa que resiste mejor el transporte y su alto contenido de aceite.',
    categoria: 'CULTIVOS',
    dificultad: 'novato',
  },
  {
    id: 'C-G02',
    pregunta: '¿Qué significa que un cultivo tenga "fotoperíodo corto"?',
    opciones: [
      'Necesita poca luz solar para crecer',
      'Florece cuando las noches son más largas que los días',
      'Solo crece en invierno',
      'Necesita riego nocturno',
    ],
    respuestaCorrecta: 1,
    explicacion: 'Las plantas de día corto florecen cuando la duración de la noche supera un umbral crítico, típicamente al final del verano.',
    categoria: 'CULTIVOS',
    dificultad: 'guardian',
  },
  {
    id: 'C-G03',
    pregunta: '¿Cuál es el principal polinizador del aguacate?',
    opciones: ['Mariposa monarca', 'Colibrí', 'Abeja melífera', 'Viento'],
    respuestaCorrecta: 2,
    explicacion: 'La abeja melífera (Apis mellifera) es el polinizador más importante del aguacate.',
    categoria: 'CULTIVOS',
    dificultad: 'guardian',
  },
  {
    id: 'S-N03',
    pregunta: '¿Qué es la materia orgánica del suelo?',
    opciones: [
      'Fertilizante químico disuelto',
      'Restos de plantas y animales en descomposición',
      'Piedras y minerales triturados',
      'Agua con nutrientes',
    ],
    respuestaCorrecta: 1,
    explicacion: 'La materia orgánica proviene de restos vegetales, animales y microorganismos. Mejora la estructura del suelo.',
    categoria: 'SUELO',
    dificultad: 'novato',
  },
  {
    id: 'C-N04',
    pregunta: '¿Cuánto tiempo tarda un árbol de aguacate en dar su primera cosecha?',
    opciones: ['6 meses', '1 año', '3-5 años', '10 años'],
    respuestaCorrecta: 2,
    explicacion: 'Un árbol de aguacate tarda entre 3 y 5 años en producir fruta después de ser plantado.',
    categoria: 'CULTIVOS',
    dificultad: 'novato',
  },
  {
    id: 'S-N04',
    pregunta: '¿Para qué sirve hacer un análisis de suelo?',
    opciones: [
      'Para saber cuánta lluvia caerá',
      'Para conocer los nutrientes disponibles y el pH',
      'Para medir la temperatura del aire',
      'Para contar las plagas',
    ],
    respuestaCorrecta: 1,
    explicacion: 'El análisis de suelo te dice exactamente qué nutrientes tiene tu tierra y en qué cantidad.',
    categoria: 'SUELO',
    dificultad: 'novato',
  },
];

// ── Component Props ────────────────────────────────────────────

interface TriviaAgricolaProps {
  questions?: TriviaQuestion[];
  onComplete?: (xp: number, coins: number, correct: number) => void;
  onClose?: () => void;
}

// ── Option labels ──────────────────────────────────────────────
const OPTION_LABELS = ['A', 'B', 'C', 'D'];

// ── Sub-components ─────────────────────────────────────────────

function ProgressBar({
  current,
  total,
  t,
}: {
  current: number;
  total: number;
  t: ReturnType<typeof getTheme>;
}) {
  const pct = ((current) / total) * 100;
  return (
    <div style={{ marginBottom: SPACING.lg }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: SPACING.xs,
        }}
      >
        <span
          style={{
            fontFamily: FONTS.body,
            fontSize: TYPOGRAPHY.caption,
            fontWeight: FONT_WEIGHTS.caption,
            color: t.textSecondary,
          }}
        >
          Pregunta {current + 1} de {total}
        </span>
      </div>
      <div
        style={{
          height: DIMENSIONS.progressBarHeight,
          borderRadius: DIMENSIONS.borderRadiusPill,
          background: t.border,
          overflow: 'hidden',
        }}
      >
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: ANIMATION.normal / 1000, ease: 'easeOut' }}
          style={{
            height: '100%',
            borderRadius: DIMENSIONS.borderRadiusPill,
            background: BRAND.green,
          }}
        />
      </div>
    </div>
  );
}

function TimerBar({
  timeLeft,
  maxTime,
  t,
}: {
  timeLeft: number;
  maxTime: number;
  t: ReturnType<typeof getTheme>;
}) {
  const pct = (timeLeft / maxTime) * 100;
  const barColor = timeLeft <= 5 ? BRAND.red : timeLeft <= 10 ? BRAND.orange : BRAND.green;

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: SPACING.sm,
        marginBottom: SPACING.lg,
      }}
    >
      <Clock size={DIMENSIONS.iconSm} color={barColor} />
      <div
        style={{
          flex: 1,
          height: DIMENSIONS.progressBarMiniHeight + 2,
          borderRadius: DIMENSIONS.borderRadiusPill,
          background: t.border,
          overflow: 'hidden',
        }}
      >
        <motion.div
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.3, ease: 'linear' }}
          style={{
            height: '100%',
            borderRadius: DIMENSIONS.borderRadiusPill,
            background: barColor,
          }}
        />
      </div>
      <span
        style={{
          fontFamily: FONTS.mono,
          fontSize: TYPOGRAPHY.caption,
          fontWeight: FONT_WEIGHTS.label,
          color: barColor,
          minWidth: 28,
          textAlign: 'right',
        }}
      >
        {timeLeft}s
      </span>
    </div>
  );
}

// ── Main Component ─────────────────────────────────────────────

export function TriviaAgricola({
  questions = SAMPLE_QUESTIONS,
  onComplete,
  onClose,
}: TriviaAgricolaProps) {
  const t = getTheme(useAppStore((s) => s.theme));

  const {
    phase,
    currentIndex,
    currentQuestion,
    dailyQuestions,
    results,
    selectedOption,
    answerResult,
    timeLeft,
    alreadyPlayed,
    correctCount,
    xpEarned,
    coinsEarned,
    isPerfect,
    shareText,
    streak,
    totalQuestions,
    startGame,
    handleAnswer,
    nextQuestion,
  } = useTrivia(questions);

  const handleShare = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(shareText);
    } catch {
      // Fallback — not critical
    }
  }, [shareText]);

  const handleFinish = useCallback(() => {
    onComplete?.(xpEarned, coinsEarned, correctCount);
    onClose?.();
  }, [onComplete, onClose, xpEarned, coinsEarned, correctCount]);

  // ── Card wrapper style ──
  const cardStyle: React.CSSProperties = {
    background: t.card,
    borderRadius: DIMENSIONS.borderRadius,
    padding: DIMENSIONS.cardPadding,
    boxShadow: SHADOWS.cardSubtle,
    border: `1px solid ${t.border}`,
    maxWidth: 480,
    width: '100%',
    margin: '0 auto',
    fontFamily: FONTS.body,
  };

  // ── INTRO SCREEN ──
  if (phase === 'intro') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: ANIMATION.normal / 1000, ease: EASING.default }}
        style={cardStyle}
      >
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: SPACING.xl }}>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={EASING.springBouncy}
            style={{
              width: 64,
              height: 64,
              borderRadius: DIMENSIONS.borderRadius,
              background: `${BRAND.green}18`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto',
              marginBottom: SPACING.md,
            }}
          >
            <Sprout size={36} color={BRAND.green} />
          </motion.div>
          <h2
            style={{
              fontFamily: FONTS.heading,
              fontSize: TYPOGRAPHY.display,
              fontWeight: FONT_WEIGHTS.display,
              color: t.text,
              margin: 0,
              marginBottom: SPACING.xs,
            }}
          >
            Trivia Agrícola
          </h2>
          <p
            style={{
              fontSize: TYPOGRAPHY.body,
              color: t.textSecondary,
              margin: 0,
            }}
          >
            5 preguntas, 30 segundos cada una
          </p>
        </div>

        {/* Streak */}
        {streak.current > 0 && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: SPACING.sm,
              padding: SPACING.md,
              borderRadius: DIMENSIONS.borderRadius,
              background: `${BRAND.orange}14`,
              marginBottom: SPACING.xl,
            }}
          >
            <Flame size={DIMENSIONS.iconMd} color={BRAND.orange} />
            <span
              style={{
                fontSize: TYPOGRAPHY.body,
                fontWeight: FONT_WEIGHTS.heading,
                color: BRAND.orange,
              }}
            >
              Racha de Trivia: {streak.current} día{streak.current !== 1 ? 's' : ''}
            </span>
          </div>
        )}

        {/* Start button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97, ...BUTTON_PRESS }}
          onClick={startGame}
          disabled={alreadyPlayed}
          style={{
            width: '100%',
            height: DIMENSIONS.buttonPrimary,
            minHeight: DIMENSIONS.minTouchTarget,
            borderRadius: DIMENSIONS.borderRadius,
            border: 'none',
            background: alreadyPlayed ? t.textMuted : BRAND.green,
            boxShadow: alreadyPlayed ? 'none' : `${SHADOWS.button} ${BRAND_SHADOWS.green}`,
            color: '#FFFFFF',
            fontFamily: FONTS.body,
            fontSize: TYPOGRAPHY.body,
            fontWeight: FONT_WEIGHTS.heading,
            cursor: alreadyPlayed ? 'not-allowed' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: SPACING.sm,
          }}
        >
          {alreadyPlayed ? 'Ya jugaste hoy — vuelve mañana' : 'Comenzar'}
          {!alreadyPlayed && <ChevronRight size={DIMENSIONS.iconSm} />}
        </motion.button>
      </motion.div>
    );
  }

  // ── PLAYING / FEEDBACK SCREENS ──
  if ((phase === 'playing' || phase === 'feedback') && currentQuestion) {
    const isCorrectAnswer = (idx: number) => idx === currentQuestion.respuestaCorrecta;

    const getOptionBg = (idx: number): string => {
      if (phase !== 'feedback') return t.card;
      if (isCorrectAnswer(idx)) return `${BRAND.green}20`;
      if (idx === selectedOption && !isCorrectAnswer(idx)) return `${BRAND.red}20`;
      return t.card;
    };

    const getOptionBorder = (idx: number): string => {
      if (phase !== 'feedback') return t.border;
      if (isCorrectAnswer(idx)) return BRAND.green;
      if (idx === selectedOption && !isCorrectAnswer(idx)) return BRAND.red;
      return t.border;
    };

    const getOptionTextColor = (idx: number): string => {
      if (phase !== 'feedback') return t.text;
      if (isCorrectAnswer(idx)) return BRAND.green;
      if (idx === selectedOption && !isCorrectAnswer(idx)) return BRAND.red;
      return t.textMuted;
    };

    return (
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestion.id}
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -60 }}
          transition={{ duration: ANIMATION.fast / 1000, ease: EASING.default }}
          style={cardStyle}
        >
          {/* Progress */}
          <ProgressBar current={currentIndex} total={totalQuestions} t={t} />

          {/* Timer */}
          {phase === 'playing' && <TimerBar timeLeft={timeLeft} maxTime={30} t={t} />}

          {/* Category pill */}
          <div
            style={{
              display: 'inline-block',
              padding: `${SPACING.xs}px ${SPACING.md}px`,
              borderRadius: DIMENSIONS.borderRadiusPill,
              background: `${BRAND.blue}18`,
              marginBottom: SPACING.lg,
            }}
          >
            <span
              style={{
                fontSize: TYPOGRAPHY.label,
                fontWeight: FONT_WEIGHTS.label,
                color: BRAND.blue,
                textTransform: 'uppercase',
                letterSpacing: 0.5,
              }}
            >
              {currentQuestion.categoria}
            </span>
          </div>

          {/* Question text */}
          <h3
            style={{
              fontFamily: FONTS.heading,
              fontSize: TYPOGRAPHY.heading,
              fontWeight: FONT_WEIGHTS.heading,
              color: t.text,
              margin: 0,
              marginBottom: SPACING.xl,
              lineHeight: 1.3,
            }}
          >
            {currentQuestion.pregunta}
          </h3>

          {/* Options */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: SPACING.md }}>
            {currentQuestion.opciones.map((opcion, idx) => (
              <motion.button
                key={idx}
                whileHover={phase === 'playing' ? { scale: 1.01 } : undefined}
                whileTap={phase === 'playing' ? { scale: 0.98 } : undefined}
                onClick={() => phase === 'playing' && handleAnswer(idx)}
                disabled={phase === 'feedback'}
                style={{
                  width: '100%',
                  minHeight: DIMENSIONS.minTouchTarget,
                  padding: `${SPACING.md}px ${SPACING.lg}px`,
                  borderRadius: DIMENSIONS.borderRadius,
                  border: `2px solid ${getOptionBorder(idx)}`,
                  background: getOptionBg(idx),
                  cursor: phase === 'playing' ? 'pointer' : 'default',
                  display: 'flex',
                  alignItems: 'center',
                  gap: SPACING.md,
                  textAlign: 'left',
                  fontFamily: FONTS.body,
                  transition: `all ${ANIMATION.fast}ms`,
                }}
              >
                {/* Label badge */}
                <span
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 8,
                    background:
                      phase === 'feedback' && isCorrectAnswer(idx)
                        ? BRAND.green
                        : phase === 'feedback' && idx === selectedOption
                          ? BRAND.red
                          : t.border,
                    color:
                      phase === 'feedback' && (isCorrectAnswer(idx) || idx === selectedOption)
                        ? '#FFFFFF'
                        : t.textSecondary,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: TYPOGRAPHY.caption,
                    fontWeight: FONT_WEIGHTS.label,
                    flexShrink: 0,
                  }}
                >
                  {phase === 'feedback' && isCorrectAnswer(idx) ? (
                    <CheckCircle2 size={18} />
                  ) : phase === 'feedback' && idx === selectedOption && !isCorrectAnswer(idx) ? (
                    <XCircle size={18} />
                  ) : (
                    OPTION_LABELS[idx]
                  )}
                </span>

                {/* Option text */}
                <span
                  style={{
                    fontSize: TYPOGRAPHY.body,
                    fontWeight: FONT_WEIGHTS.body,
                    color: getOptionTextColor(idx),
                    flex: 1,
                  }}
                >
                  {opcion}
                </span>
              </motion.button>
            ))}
          </div>

          {/* Feedback: explanation + XP toast */}
          {phase === 'feedback' && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: ANIMATION.fast / 1000 }}
              style={{ marginTop: SPACING.xl }}
            >
              {/* Result badge */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: SPACING.sm,
                  marginBottom: SPACING.md,
                }}
              >
                {answerResult === 'correct' ? (
                  <span
                    style={{
                      fontSize: TYPOGRAPHY.body,
                      fontWeight: FONT_WEIGHTS.heading,
                      color: BRAND.green,
                    }}
                  >
                    ¡Correcto! +15 XP
                  </span>
                ) : answerResult === 'timeout' ? (
                  <span
                    style={{
                      fontSize: TYPOGRAPHY.body,
                      fontWeight: FONT_WEIGHTS.heading,
                      color: BRAND.orange,
                    }}
                  >
                    ¡Tiempo agotado!
                  </span>
                ) : (
                  <span
                    style={{
                      fontSize: TYPOGRAPHY.body,
                      fontWeight: FONT_WEIGHTS.heading,
                      color: BRAND.red,
                    }}
                  >
                    Incorrecto
                  </span>
                )}
              </div>

              {/* Explanation */}
              <p
                style={{
                  fontSize: TYPOGRAPHY.caption,
                  color: t.textSecondary,
                  margin: 0,
                  marginBottom: SPACING.lg,
                  lineHeight: 1.5,
                }}
              >
                {currentQuestion.explicacion}
              </p>

              {/* Next button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97, ...BUTTON_PRESS }}
                onClick={nextQuestion}
                style={{
                  width: '100%',
                  height: DIMENSIONS.buttonSecondary,
                  minHeight: DIMENSIONS.minTouchTarget,
                  borderRadius: DIMENSIONS.borderRadius,
                  border: 'none',
                  background: BRAND.blue,
                  boxShadow: `${SHADOWS.button} ${BRAND_SHADOWS.blue}`,
                  color: '#FFFFFF',
                  fontFamily: FONTS.body,
                  fontSize: TYPOGRAPHY.body,
                  fontWeight: FONT_WEIGHTS.heading,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: SPACING.sm,
                }}
              >
                {currentIndex + 1 < totalQuestions ? 'Siguiente' : 'Ver resultados'}
                <ChevronRight size={DIMENSIONS.iconSm} />
              </motion.button>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    );
  }

  // ── RESULTS SCREEN ──
  if (phase === 'results') {
    const emojiGrid = results
      .map((r) => (r.result === 'correct' ? '🟢' : '🔴'))
      .join('');

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: ANIMATION.normal / 1000, ease: EASING.default }}
        style={cardStyle}
      >
        {/* Trophy / celebration */}
        <div style={{ textAlign: 'center', marginBottom: SPACING.xl }}>
          <motion.div
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={EASING.springBouncy}
            style={{
              width: 72,
              height: 72,
              borderRadius: '50%',
              background: isPerfect ? `${BRAND.gold}20` : `${BRAND.green}18`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto',
              marginBottom: SPACING.lg,
            }}
          >
            <Trophy
              size={36}
              color={isPerfect ? BRAND.gold : BRAND.green}
            />
          </motion.div>

          <h2
            style={{
              fontFamily: FONTS.heading,
              fontSize: TYPOGRAPHY.display,
              fontWeight: FONT_WEIGHTS.display,
              color: t.text,
              margin: 0,
              marginBottom: SPACING.xs,
            }}
          >
            {isPerfect ? '¡Perfecto!' : correctCount >= 3 ? '¡Bien hecho!' : 'Sigue aprendiendo'}
          </h2>

          {/* Score */}
          <p
            style={{
              fontSize: 40,
              fontWeight: FONT_WEIGHTS.display,
              fontFamily: FONTS.body,
              color: BRAND.green,
              margin: 0,
              marginBottom: SPACING.xs,
            }}
          >
            {correctCount}/{totalQuestions}
          </p>

          {/* Emoji grid */}
          <p
            style={{
              fontSize: TYPOGRAPHY.heading,
              margin: 0,
              letterSpacing: 4,
              marginBottom: SPACING.lg,
            }}
          >
            {emojiGrid}
          </p>
        </div>

        {/* Stats row */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            gap: SPACING.md,
            marginBottom: SPACING.xl,
          }}
        >
          {[
            { icon: <Zap size={DIMENSIONS.iconSm} color={BRAND.purple} />, value: `+${xpEarned}`, label: 'XP' },
            { icon: <span style={{ fontSize: 18 }}>🪙</span>, value: `+${coinsEarned}`, label: 'Monedas' },
            { icon: <Flame size={DIMENSIONS.iconSm} color={BRAND.orange} />, value: `${streak.current}`, label: 'Racha' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: ANIMATION.fast / 1000 }}
              style={{
                textAlign: 'center',
                padding: SPACING.md,
                borderRadius: DIMENSIONS.borderRadius,
                background: t.bg,
                border: `1px solid ${t.border}`,
              }}
            >
              <div style={{ marginBottom: SPACING.xs }}>{stat.icon}</div>
              <div
                style={{
                  fontSize: TYPOGRAPHY.heading,
                  fontWeight: FONT_WEIGHTS.heading,
                  color: t.text,
                }}
              >
                {stat.value}
              </div>
              <div
                style={{
                  fontSize: TYPOGRAPHY.label,
                  fontWeight: FONT_WEIGHTS.label,
                  color: t.textSecondary,
                }}
              >
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Share button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97, ...BUTTON_PRESS }}
          onClick={handleShare}
          style={{
            width: '100%',
            height: DIMENSIONS.buttonPrimary,
            minHeight: DIMENSIONS.minTouchTarget,
            borderRadius: DIMENSIONS.borderRadius,
            border: 'none',
            background: BRAND.green,
            boxShadow: `${SHADOWS.button} ${BRAND_SHADOWS.green}`,
            color: '#FFFFFF',
            fontFamily: FONTS.body,
            fontSize: TYPOGRAPHY.body,
            fontWeight: FONT_WEIGHTS.heading,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: SPACING.sm,
            marginBottom: SPACING.md,
          }}
        >
          <Share2 size={DIMENSIONS.iconSm} />
          Compartir
        </motion.button>

        {/* Close button */}
        {onClose && (
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleFinish}
            style={{
              width: '100%',
              height: DIMENSIONS.buttonSecondary,
              minHeight: DIMENSIONS.minTouchTarget,
              borderRadius: DIMENSIONS.borderRadius,
              border: `2px solid ${t.border}`,
              background: 'transparent',
              color: t.textSecondary,
              fontFamily: FONTS.body,
              fontSize: TYPOGRAPHY.body,
              fontWeight: FONT_WEIGHTS.heading,
              cursor: 'pointer',
            }}
          >
            Cerrar
          </motion.button>
        )}
      </motion.div>
    );
  }

  // Fallback
  return null;
}
