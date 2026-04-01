import { motion } from "framer-motion";
import { Lock } from "lucide-react";

interface AchievementBadgeProps {
  icono: string;
  nombre: string;
  descripcion: string;
  desbloqueado: boolean;
  xp: number;
  onClick?: () => void;
}

function getRarity(xp: number): { tier: string; bg: string; border: string; glow: string } {
  if (xp >= 100) return { tier: "epic", bg: "linear-gradient(135deg, #fff8e1, #ffe082)", border: "#ffc107", glow: "0 0 12px rgba(255,193,7,0.4)" };
  if (xp >= 50) return { tier: "rare", bg: "linear-gradient(135deg, #e8f5e9, #c8e6c9)", border: "#2e7d32", glow: "0 0 8px rgba(46,125,50,0.3)" };
  if (xp >= 25) return { tier: "uncommon", bg: "linear-gradient(135deg, #e8f5e9, #f1f8e9)", border: "#4caf50", glow: "none" };
  return { tier: "common", bg: "linear-gradient(135deg, #fafafa, #f5f5f5)", border: "#e0e0e0", glow: "none" };
}

export function AchievementBadge({ icono, nombre, descripcion, desbloqueado, xp, onClick }: AchievementBadgeProps) {
  const rarity = getRarity(xp);
  const isShiny = rarity.tier === "rare" || rarity.tier === "epic";

  return (
    <motion.button
      className="flex flex-col items-center gap-1.5 p-3 rounded-xl transition-colors text-center relative overflow-hidden"
      style={{
        background: desbloqueado ? rarity.bg : "#fafafa",
        border: desbloqueado ? `1px solid ${rarity.border}` : "1px solid #e0e0e0",
        opacity: desbloqueado ? 1 : 0.5,
        filter: desbloqueado ? "none" : "grayscale(100%)",
        cursor: onClick ? "pointer" : "default",
        boxShadow: desbloqueado ? rarity.glow : "none",
      }}
      onClick={onClick}
      whileHover={desbloqueado ? { scale: 1.05 } : {}}
      whileTap={desbloqueado ? { scale: 0.95 } : {}}
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: desbloqueado ? 1 : 0.5 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Shimmer on rare/epic */}
      {desbloqueado && isShiny && (
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "linear-gradient(110deg, transparent 30%, rgba(255,255,255,0.5) 50%, transparent 70%)",
          }}
          animate={{ x: ["-150%", "250%"] }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear", repeatDelay: 1 }}
        />
      )}

      {/* Pulsating glow ring on unlocked */}
      {desbloqueado && (
        <motion.div
          className="absolute inset-0 rounded-xl pointer-events-none"
          style={{ border: `1px solid ${rarity.border}` }}
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      )}

      <div className="relative">
        <span className="text-2xl">{icono}</span>
        {/* Lock overlay */}
        {!desbloqueado && (
          <div className="absolute inset-0 flex items-center justify-center">
            <Lock className="h-3.5 w-3.5 text-gray-400" strokeWidth={2.5} />
          </div>
        )}
      </div>
      <p className="text-[11px] font-semibold leading-tight text-foreground">{nombre}</p>
      {desbloqueado && (
        <span className="text-[9px] font-medium px-1.5 py-0.5 rounded-full bg-[#e8f5e9] text-[#2e7d32]">
          +{xp} XP
        </span>
      )}
    </motion.button>
  );
}
