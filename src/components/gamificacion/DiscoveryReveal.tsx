import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import {
  type Discovery,
  type Rarity,
  getDiscoveryAnimation,
  getDiscoveryTypeIcon,
} from "@/lib/discoveryEngine";
import { RARITY, DARK, DIMENSIONS, EASING } from "@/lib/tokens";

// ═══ Props ═══

interface DiscoveryRevealProps {
  discovery: Discovery | null;
  show: boolean;
  onClaim: (discovery: Discovery) => void;
  onDismiss: () => void;
}

// ═══ Rarity visual configs ═══

function getRarityGradient(rarity: Rarity): string {
  switch (rarity) {
    case "common":
      return `linear-gradient(135deg, ${DARK.card}, #1a2e1a, ${DARK.card})`;
    case "uncommon":
      return `linear-gradient(135deg, ${DARK.card}, #0d2818, #102a20)`;
    case "rare":
      return `linear-gradient(135deg, ${DARK.card}, #0d1a30, #101e3a)`;
    case "epic":
      return `linear-gradient(135deg, ${DARK.card}, #1a0d30, #220e40)`;
    case "legendary":
      return `linear-gradient(135deg, #2a1a00, #3a2800, #2a1a00)`;
  }
}

function getRarityBorder(rarity: Rarity): string {
  return `1px solid ${RARITY[rarity]}44`;
}

function getRarityGlow(rarity: Rarity): string {
  const anim = getDiscoveryAnimation(rarity);
  const alpha = Math.round(anim.glowIntensity * 80);
  const hex = alpha.toString(16).padStart(2, "0");
  return `0 0 40px ${anim.glowColor}${hex}, 0 0 80px ${anim.glowColor}${Math.round(alpha * 0.5).toString(16).padStart(2, "0")}, 0 20px 60px rgba(0,0,0,0.4)`;
}

function getRarityLabelColor(rarity: Rarity): string {
  return RARITY[rarity];
}

// ═══ Sparkle component ═══

function Sparkle({ delay, x, y }: { delay: number; x: string; y: string }) {
  return (
    <motion.div
      className="absolute text-lg pointer-events-none"
      style={{ top: y, left: x }}
      initial={{ scale: 0, opacity: 0, rotate: 0 }}
      animate={{
        scale: [0, 1.2, 0],
        opacity: [0, 1, 0],
        rotate: [0, 180],
      }}
      transition={{
        duration: 1.8,
        delay,
        repeat: Infinity,
        repeatDelay: 1.5,
      }}
    >
      ✨
    </motion.div>
  );
}

// ═══ Confetti piece ═══

function ConfettiPiece({ index }: { index: number }) {
  const colors = ["#58CC02", "#1CB0F6", "#A855F7", "#FF9600", "#FFC800", "#FF86D0"];
  const color = colors[index % colors.length];
  const startX = 50 + (Math.random() - 0.5) * 20;
  const endX = startX + (Math.random() - 0.5) * 120;
  const rotation = Math.random() * 720 - 360;

  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{
        width: 8,
        height: 8,
        borderRadius: Math.random() > 0.5 ? "50%" : 2,
        backgroundColor: color,
        left: `${startX}%`,
        top: "50%",
      }}
      initial={{ opacity: 1, y: 0, x: 0, rotate: 0, scale: 1 }}
      animate={{
        opacity: [1, 1, 0],
        y: [0, -(150 + Math.random() * 200), 300],
        x: [0, (endX - startX) * 2],
        rotate: rotation,
        scale: [1, 1.2, 0.5],
      }}
      transition={{
        duration: 2 + Math.random(),
        delay: Math.random() * 0.3,
        ease: "easeOut",
      }}
    />
  );
}

// ═══ Main Component ═══

export function DiscoveryReveal({
  discovery,
  show,
  onClaim,
  onDismiss,
}: DiscoveryRevealProps) {
  const [claimed, setClaimed] = useState(false);

  // Reset claimed state when a new discovery is shown
  useEffect(() => {
    if (show) setClaimed(false);
  }, [show, discovery?.id]);

  if (!discovery) return null;

  const anim = getDiscoveryAnimation(discovery.rarity);
  const icon = getDiscoveryTypeIcon(discovery.type);

  const handleClaim = () => {
    if (claimed) return;
    setClaimed(true);
    onClaim(discovery);
    // Auto-dismiss after a short delay
    setTimeout(onDismiss, 600);
  };

  // Build reward text
  const rewardParts: string[] = [];
  if (discovery.reward.xp) rewardParts.push(`+${discovery.reward.xp} XP`);
  if (discovery.reward.coins) rewardParts.push(`+${discovery.reward.coins} Monedas`);
  if (discovery.reward.item) rewardParts.push("Objeto desbloqueado");
  const rewardText = rewardParts.join("  ·  ");

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onDismiss}
          />

          {/* Screen shake wrapper for legendary */}
          <motion.div
            className="relative z-10 w-full max-w-sm mx-4"
            animate={
              anim.screenShake
                ? {
                    x: [0, -3, 3, -2, 2, 0],
                    y: [0, 2, -2, 1, -1, 0],
                  }
                : {}
            }
            transition={
              anim.screenShake
                ? { duration: 0.5, delay: 0.3, repeat: 2, repeatDelay: 0.8 }
                : {}
            }
          >
            {/* Confetti layer */}
            {anim.confetti && (
              <div className="absolute inset-0 overflow-visible pointer-events-none">
                {[...Array(24)].map((_, i) => (
                  <ConfettiPiece key={i} index={i} />
                ))}
              </div>
            )}

            {/* Card */}
            <motion.div
              className="relative overflow-hidden text-center"
              style={{
                background: getRarityGradient(discovery.rarity),
                border: getRarityBorder(discovery.rarity),
                boxShadow: getRarityGlow(discovery.rarity),
                borderRadius: DIMENSIONS.borderRadius,
                padding: DIMENSIONS.cardPadding * 2,
              }}
              initial={{ scale: 0.5, y: 50, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.8, y: 30, opacity: 0 }}
              transition={{ duration: 0.6, ease: EASING.default }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Sparkles layer */}
              {anim.sparkles &&
                [...Array(anim.sparkleCount)].map((_, i) => (
                  <Sparkle
                    key={i}
                    delay={0.2 + i * 0.12}
                    x={`${5 + Math.random() * 90}%`}
                    y={`${5 + Math.random() * 90}%`}
                  />
                ))}

              {/* Glow ring behind icon */}
              <motion.div
                className="absolute left-1/2 top-1/4 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
                style={{
                  width: 120,
                  height: 120,
                  background: `radial-gradient(circle, ${anim.glowColor}33 0%, transparent 70%)`,
                }}
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.5, 0.8, 0.5],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />

              {/* Rarity label */}
              <motion.div
                className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4"
                style={{
                  color: getRarityLabelColor(discovery.rarity),
                  backgroundColor: `${RARITY[discovery.rarity]}22`,
                  border: `1px solid ${RARITY[discovery.rarity]}44`,
                }}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.4 }}
              >
                {anim.label}
              </motion.div>

              {/* Type icon */}
              <motion.p
                className="text-5xl mb-3"
                initial={{ scale: 0 }}
                animate={{ scale: [0, 1.4, 1] }}
                transition={{
                  duration: 0.6,
                  delay: 0.3,
                  ...EASING.springBouncy,
                }}
              >
                {icon}
              </motion.p>

              {/* Title */}
              <motion.h2
                className="text-xl font-extrabold text-white mb-2"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.4 }}
              >
                {discovery.title}
              </motion.h2>

              {/* Description */}
              <motion.p
                className="text-sm leading-relaxed mb-4"
                style={{ color: DARK.textSecondary }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.55, duration: 0.4 }}
              >
                {discovery.description}
              </motion.p>

              {/* Reward line */}
              {rewardText && (
                <motion.div
                  className="inline-block px-4 py-2 rounded-xl text-sm font-bold mb-6"
                  style={{
                    color: anim.glowColor,
                    backgroundColor: `${anim.glowColor}15`,
                    border: `1px solid ${anim.glowColor}33`,
                  }}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.65, duration: 0.4 }}
                >
                  {rewardText}
                </motion.div>
              )}

              {/* Claim button */}
              <motion.button
                className="block w-full py-3 rounded-xl text-base font-bold transition-colors"
                style={{
                  background: claimed
                    ? `${anim.glowColor}66`
                    : anim.glowColor,
                  color: discovery.rarity === "legendary" ? "#1a1000" : "#fff",
                  boxShadow: claimed
                    ? "none"
                    : `0 4px 0 ${anim.glowColor}88`,
                  cursor: claimed ? "default" : "pointer",
                }}
                onClick={handleClaim}
                whileHover={claimed ? {} : { scale: 1.03 }}
                whileTap={claimed ? {} : { scale: 0.97, y: 2 }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.75, duration: 0.4 }}
              >
                {claimed ? "Reclamado" : "Reclamar"}
              </motion.button>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
