import { useState } from "react";
import { motion } from "framer-motion";
import { AchievementBadge } from "./AchievementBadge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { LogroCompleto } from "@/types/gamificacion";

interface AchievementShowcaseProps {
  logros: LogroCompleto[];
}

export function AchievementShowcase({ logros }: AchievementShowcaseProps) {
  const [selected, setSelected] = useState<LogroCompleto | null>(null);

  const categorias = Array.from(new Set(logros.map((l) => l.categoria)));
  const desbloqueadosCount = logros.filter((l) => l.desbloqueado).length;
  const totalXP = logros.filter((l) => l.desbloqueado).reduce((sum, l) => sum + l.xp_recompensa, 0);

  // Rarity distribution
  const common = logros.filter((l) => l.desbloqueado && l.xp_recompensa < 25).length;
  const uncommon = logros.filter((l) => l.desbloqueado && l.xp_recompensa >= 25 && l.xp_recompensa < 50).length;
  const rare = logros.filter((l) => l.desbloqueado && l.xp_recompensa >= 50 && l.xp_recompensa < 100).length;
  const epic = logros.filter((l) => l.desbloqueado && l.xp_recompensa >= 100).length;

  return (
    <div className="space-y-6">
      {/* Stats header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-foreground">Logros</h3>
        <span className="text-sm text-muted-foreground">
          {desbloqueadosCount} / {logros.length}
        </span>
      </div>

      {/* Rarity distribution bar */}
      <div className="flex items-center gap-3 text-[10px] text-muted-foreground">
        <span className="font-semibold">{totalXP} XP ganado</span>
        <span>·</span>
        <div className="flex items-center gap-2">
          {epic > 0 && <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-amber-400" />{epic} epico</span>}
          {rare > 0 && <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-[#2e7d32]" />{rare} raro</span>}
          {uncommon > 0 && <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-[#4caf50]" />{uncommon} poco comun</span>}
          {common > 0 && <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-gray-300" />{common} comun</span>}
        </div>
      </div>

      {categorias.map((cat, catIdx) => {
        const catLogros = logros.filter((l) => l.categoria === cat);
        const catLabel = cat.charAt(0).toUpperCase() + cat.slice(1);
        const catUnlocked = catLogros.filter((l) => l.desbloqueado).length;

        return (
          <motion.div
            key={cat}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: catIdx * 0.1, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center justify-between mb-1.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {catLabel}
              </p>
              <span className="text-[10px] text-muted-foreground">{catUnlocked}/{catLogros.length}</span>
            </div>
            {/* Category progress bar */}
            <div className="w-full h-1 rounded-full bg-gray-100 mb-3 overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-[#4caf50]"
                initial={{ width: 0 }}
                animate={{ width: catLogros.length > 0 ? `${(catUnlocked / catLogros.length) * 100}%` : "0%" }}
                transition={{ duration: 0.6, delay: catIdx * 0.1 + 0.2, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">
              {catLogros.map((logro, i) => (
                <motion.div
                  key={logro.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: catIdx * 0.1 + i * 0.03, duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                >
                  <AchievementBadge
                    icono={logro.icono}
                    nombre={logro.nombre}
                    descripcion={logro.descripcion}
                    desbloqueado={logro.desbloqueado}
                    xp={logro.xp_recompensa}
                    onClick={() => setSelected(logro)}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        );
      })}

      <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
        <DialogContent className="sm:max-w-sm">
          {selected && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <span className="text-3xl">{selected.icono}</span>
                  {selected.nombre}
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-3 pt-2">
                <p className="text-sm text-muted-foreground">{selected.descripcion}</p>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium px-2 py-1 rounded-full"
                    style={{
                      background: selected.desbloqueado ? "#e8f5e9" : "#f5f5f5",
                      color: selected.desbloqueado ? "#2e7d32" : "#9e9e9e",
                    }}>
                    {selected.desbloqueado ? "Desbloqueado" : "Bloqueado"}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    +{selected.xp_recompensa} XP
                  </span>
                </div>
                {selected.desbloqueado_at && (
                  <p className="text-[10px] text-muted-foreground">
                    Desbloqueado el {new Date(selected.desbloqueado_at).toLocaleDateString("es-MX")}
                  </p>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
