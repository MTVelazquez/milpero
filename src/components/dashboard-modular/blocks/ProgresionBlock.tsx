import { motion } from "framer-motion";
import { XPBar } from "@/components/gamificacion/XPBar";
import { StreakCounter } from "@/components/gamificacion/StreakCounter";
import { useNarrativa } from "@/hooks/useNarrativa";
import { AchievementBadge } from "@/components/gamificacion/AchievementBadge";
import { useLogros } from "@/hooks/useLogros";
import { getStreakNarrative } from "@/lib/narrativeEngine";

export function ProgresionBlock() {
  const { xp, nivel, progress, toNext, racha, rachaMax } = useNarrativa();
  const { logros } = useLogros();
  const recentLogros = logros.filter((l) => l.desbloqueado).slice(-3);

  // Find 2 closest-to-unlock achievements (locked, sorted by XP cost ascending)
  const proximosLogros = logros
    .filter((l) => !l.desbloqueado)
    .sort((a, b) => a.xp_recompensa - b.xp_recompensa)
    .slice(0, 2);

  // Daily briefing text
  const briefing = getStreakNarrative(racha);

  return (
    <div className="space-y-4">
      {/* Daily briefing */}
      <motion.p
        className="text-[11px] text-muted-foreground leading-relaxed italic"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.4 }}
      >
        {briefing}
      </motion.p>

      {/* Large level display */}
      <div className="flex items-center gap-3">
        <motion.span
          className="text-3xl font-serif font-bold"
          style={{ color: "#a6d96a" }}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          {nivel.nivel}
        </motion.span>
        <div className="flex-1">
          <p className="text-sm font-bold text-foreground">{nivel.nombre}</p>
          <XPBar xp={xp} nivel={nivel} progress={progress} toNext={toNext} />
        </div>
      </div>

      <StreakCounter days={racha} maxDays={rachaMax} />

      {/* Recent achievements */}
      {recentLogros.length > 0 && (
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
            Logros recientes
          </p>
          <div className="flex gap-1">
            {recentLogros.map((l) => (
              <AchievementBadge
                key={l.id}
                icono={l.icono}
                nombre={l.nombre}
                descripcion={l.descripcion}
                desbloqueado={true}
                xp={l.xp_recompensa}
              />
            ))}
          </div>
        </div>
      )}

      {/* Proximos logros */}
      {proximosLogros.length > 0 && (
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
            Proximos logros
          </p>
          <div className="flex gap-1">
            {proximosLogros.map((l) => (
              <AchievementBadge
                key={l.id}
                icono={l.icono}
                nombre={l.nombre}
                descripcion={l.descripcion}
                desbloqueado={false}
                xp={l.xp_recompensa}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
