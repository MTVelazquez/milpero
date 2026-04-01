import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '@/lib/store';
import { getTheme } from '@/lib/theme';
import { BRAND, SPACING, DIMENSIONS, TYPOGRAPHY, FONT_WEIGHTS, SPECIAL_TEXT, EASING, ANIMATION } from '@/lib/tokens';
import {
  icon3dSeedling, icon3dDroplet, icon3dBug, icon3dThermometer,
  icon3dBolt, icon3dRocket, icon3dMoney, icon3dLocked,
  icon3dShield, icon3dStar, icon3dCheck,
} from '@/assets/icons';

/* ─── Learning topic nodes ────────────────────────────────────── */
type NodeStatus = 'completed' | 'current' | 'locked';

interface LearningNode {
  id: string;
  icon: string;
  label: string;
  description: string;
  xp: number;
  status: NodeStatus;
}

const NODES: LearningNode[] = [
  { id: 'suelo',          icon: icon3dSeedling,     label: 'Suelo',          description: 'Aprende sobre tipos de suelo, pH y nutrientes esenciales para tus cultivos.',          xp: 50,  status: 'completed' },
  { id: 'riego',          icon: icon3dDroplet,      label: 'Riego',          description: 'Domina las estrategias de riego eficiente y ahorra agua en tu parcela.',                xp: 75,  status: 'completed' },
  { id: 'plagas',         icon: icon3dBug,          label: 'Plagas',         description: 'Identifica y combate las plagas mas comunes con manejo integrado.',                     xp: 100, status: 'completed' },
  { id: 'clima',          icon: icon3dThermometer,   label: 'Clima',          description: 'Interpreta datos climaticos para proteger tus cultivos de eventos extremos.',           xp: 100, status: 'current'   },
  { id: 'fertilizacion',  icon: icon3dBolt,         label: 'Fertilizacion',  description: 'Optimiza la nutricion de tus plantas con planes de fertilizacion inteligentes.',         xp: 125, status: 'locked'    },
  { id: 'tecnologia',     icon: icon3dRocket,       label: 'Tecnologia',     description: 'Descubre sensores, drones y herramientas de agricultura de precision.',                  xp: 150, status: 'locked'    },
  { id: 'negocio',        icon: icon3dMoney,        label: 'Negocio',        description: 'Transforma tu parcela en un negocio rentable con finanzas y comercializacion.',           xp: 200, status: 'locked'    },
];

/* ─── Zigzag offsets (Duolingo-style) ─────────────────────────── */
const ZIGZAG_OFFSETS = [0, 50, 80, 50, 0, -50, -80]; // px from center

const NODE_SIZE = 64;
const NODE_SIZE_CURRENT = 76;
const PATH_GAP = 110; // vertical gap between nodes

/* ─── Status helpers ──────────────────────────────────────────── */
function getNodeBg(status: NodeStatus): string {
  if (status === 'completed') return BRAND.green;
  if (status === 'current') return BRAND.blue;
  return '#4A5C64';
}

function getNodeGlow(status: NodeStatus): string {
  if (status === 'current') return `0 0 20px ${BRAND.blue}88, 0 0 40px ${BRAND.blue}44`;
  if (status === 'completed') return `0 0 8px ${BRAND.green}44`;
  return 'none';
}

/* ─── Component ───────────────────────────────────────────────── */
export default function Explorar() {
  const t = getTheme(useAppStore((s) => s.theme));
  const [selectedNode, setSelectedNode] = useState<string | null>(null);

  const completedCount = NODES.filter((n) => n.status === 'completed').length;
  const totalCount = NODES.length;

  // Current guardian level = completed topics + 1
  const guardianLevel = completedCount + 1;

  return (
    <div style={{ paddingBottom: SPACING['2xl'] }}>

      {/* ── Header ──────────────────────────────────────────── */}
      <div style={{ textAlign: 'center', marginBottom: SPACING.xl }}>
        <div className="flex items-center justify-center gap-2" style={{ marginBottom: SPACING.sm }}>
          <img src={icon3dShield} alt="" style={{ width: 32, height: 32 }} />
          <h1
            className="font-extrabold"
            style={{
              color: t.text,
              fontSize: TYPOGRAPHY.display,
              fontWeight: FONT_WEIGHTS.display,
              lineHeight: 1.2,
            }}
          >
            Academia del Guardian
          </h1>
        </div>

        {/* Level badge */}
        <motion.div
          className="inline-flex items-center gap-2"
          style={{
            background: BRAND.green,
            borderRadius: DIMENSIONS.borderRadiusPill,
            padding: `${SPACING.xs}px ${SPACING.lg}px`,
            marginBottom: SPACING.md,
          }}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.15, ...EASING.springBouncy }}
        >
          <img src={icon3dStar} alt="" style={{ width: 20, height: 20 }} />
          <span className="font-extrabold" style={{ color: '#fff', fontSize: TYPOGRAPHY.caption, fontWeight: FONT_WEIGHTS.label }}>
            Nivel {guardianLevel}
          </span>
        </motion.div>

        {/* Progress indicator */}
        <div style={{ color: t.textSecondary, fontSize: TYPOGRAPHY.caption, fontWeight: FONT_WEIGHTS.caption }}>
          {completedCount} de {totalCount} temas completados
        </div>

        {/* Mini progress bar */}
        <div
          style={{
            margin: `${SPACING.sm}px auto 0`,
            width: 180,
            height: DIMENSIONS.progressBarHeight,
            borderRadius: DIMENSIONS.borderRadiusPill,
            background: t.border,
            overflow: 'hidden',
          }}
        >
          <motion.div
            style={{
              height: '100%',
              borderRadius: DIMENSIONS.borderRadiusPill,
              background: BRAND.green,
            }}
            initial={{ width: 0 }}
            animate={{ width: `${(completedCount / totalCount) * 100}%` }}
            transition={{ duration: ANIMATION.normal / 1000, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>
      </div>

      {/* ── Learning Path ──────────────────────────────────── */}
      <div
        style={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          minHeight: NODES.length * PATH_GAP + 60,
        }}
      >
        {/* Dotted connector line (SVG) */}
        <svg
          style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
          preserveAspectRatio="none"
        >
          {NODES.map((node, i) => {
            if (i === NODES.length - 1) return null;
            const x1 = ZIGZAG_OFFSETS[i % ZIGZAG_OFFSETS.length];
            const x2 = ZIGZAG_OFFSETS[(i + 1) % ZIGZAG_OFFSETS.length];
            const y1 = i * PATH_GAP + NODE_SIZE / 2;
            const y2 = (i + 1) * PATH_GAP + NODE_SIZE / 2;
            const cx = 50; // center %
            const segmentColor = NODES[i + 1].status === 'locked' ? (t.text === '#FFFFFF' ? '#233845' : '#E2E8F0') : BRAND.green;
            return (
              <motion.line
                key={node.id}
                x1={`calc(${cx}% + ${x1}px)`}
                y1={y1}
                x2={`calc(${cx}% + ${x2}px)`}
                y2={y2}
                stroke={segmentColor}
                strokeWidth={3}
                strokeDasharray="8 8"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ delay: i * 0.12, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              />
            );
          })}
        </svg>

        {/* Nodes */}
        {NODES.map((node, i) => {
          const offset = ZIGZAG_OFFSETS[i % ZIGZAG_OFFSETS.length];
          const isCurrent = node.status === 'current';
          const isLocked = node.status === 'locked';
          const isCompleted = node.status === 'completed';
          const size = isCurrent ? NODE_SIZE_CURRENT : NODE_SIZE;
          const isSelected = selectedNode === node.id;

          return (
            <motion.div
              key={node.id}
              style={{
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                marginTop: i === 0 ? 0 : PATH_GAP - size,
                transform: `translateX(${offset}px)`,
                zIndex: isSelected ? 20 : 10,
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Circle button */}
              <motion.button
                onClick={() => !isLocked && setSelectedNode(isSelected ? null : node.id)}
                disabled={isLocked}
                style={{
                  width: size,
                  height: size,
                  borderRadius: '50%',
                  background: getNodeBg(node.status),
                  border: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: isLocked ? 'not-allowed' : 'pointer',
                  boxShadow: getNodeGlow(node.status),
                  position: 'relative',
                  opacity: isLocked ? 0.55 : 1,
                }}
                whileTap={!isLocked ? { scale: 0.92 } : undefined}
                animate={
                  isCurrent
                    ? {
                        boxShadow: [
                          `0 0 12px ${BRAND.blue}66, 0 0 30px ${BRAND.blue}33`,
                          `0 0 24px ${BRAND.blue}88, 0 0 50px ${BRAND.blue}44`,
                          `0 0 12px ${BRAND.blue}66, 0 0 30px ${BRAND.blue}33`,
                        ],
                        scale: [1, 1.06, 1],
                      }
                    : undefined
                }
                transition={
                  isCurrent
                    ? { duration: 2, repeat: Infinity, ease: 'easeInOut' }
                    : undefined
                }
              >
                {isCompleted ? (
                  <img src={icon3dCheck} alt="completado" style={{ width: 30, height: 30 }} />
                ) : isLocked ? (
                  <img src={icon3dLocked} alt="bloqueado" style={{ width: 28, height: 28, filter: 'grayscale(1)' }} />
                ) : (
                  <img src={node.icon} alt="" style={{ width: 34, height: 34 }} />
                )}
              </motion.button>

              {/* Label below node */}
              <span
                className="font-extrabold"
                style={{
                  marginTop: SPACING.xs,
                  fontSize: TYPOGRAPHY.label,
                  fontWeight: FONT_WEIGHTS.label,
                  color: isLocked ? t.textMuted : t.text,
                  textAlign: 'center',
                  whiteSpace: 'nowrap',
                }}
              >
                {node.label}
              </span>

              {/* ── Expanded detail card ──────────────── */}
              <AnimatePresence>
                {isSelected && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    style={{
                      position: 'absolute',
                      top: size + 28,
                      left: '50%',
                      transform: 'translateX(-50%)',
                      width: 260,
                      background: t.card,
                      borderRadius: DIMENSIONS.borderRadius,
                      border: `1px solid ${t.border}`,
                      padding: DIMENSIONS.cardPadding,
                      zIndex: 30,
                    }}
                  >
                    {/* Topic header */}
                    <div className="flex items-center gap-2" style={{ marginBottom: SPACING.sm }}>
                      <img src={node.icon} alt="" style={{ width: 28, height: 28 }} />
                      <span className="font-extrabold" style={{ color: t.text, fontSize: TYPOGRAPHY.heading, fontWeight: FONT_WEIGHTS.heading }}>
                        {node.label}
                      </span>
                    </div>

                    {/* Description */}
                    <p style={{ color: t.textSecondary, fontSize: TYPOGRAPHY.caption, lineHeight: 1.5, margin: `0 0 ${SPACING.md}px` }}>
                      {node.description}
                    </p>

                    {/* XP reward */}
                    <div className="flex items-center gap-1" style={{ marginBottom: SPACING.md }}>
                      <img src={icon3dStar} alt="" style={{ width: 18, height: 18 }} />
                      <span className="font-extrabold" style={{ color: BRAND.gold, fontSize: SPECIAL_TEXT.xpCounter.size, fontWeight: SPECIAL_TEXT.xpCounter.weight }}>
                        +{node.xp} XP
                      </span>
                    </div>

                    {/* Start button */}
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      style={{
                        width: '100%',
                        height: DIMENSIONS.buttonPrimary,
                        borderRadius: DIMENSIONS.borderRadius,
                        background: isCurrent ? BRAND.blue : BRAND.green,
                        border: 'none',
                        color: '#fff',
                        fontSize: TYPOGRAPHY.body,
                        fontWeight: FONT_WEIGHTS.heading,
                        cursor: 'pointer',
                        boxShadow: `0 4px 0 ${isCurrent ? '#1390C8' : '#45A700'}`,
                      }}
                    >
                      {isCompleted ? 'Repasar' : 'Empezar'}
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
