import { motion } from "framer-motion";
import { Trophy, Crown } from "lucide-react";
import type { EntradaClasificacion } from "@/types/gamificacion";
import { getNivelForXP } from "@/lib/xpConfig";

interface LeaderboardWidgetProps {
  ranking: EntradaClasificacion[];
  currentUserId?: string;
  isLoading?: boolean;
  periodo?: string;
  onChangePeriodo?: (p: 'semanal' | 'mensual' | 'all_time') => void;
  showPodium?: boolean;
}

const PERIOD_LABELS: Record<string, string> = {
  semanal: "Semanal",
  mensual: "Mensual",
  all_time: "Historico",
};

const POSITION_STYLES: Record<number, { bg: string; text: string; icon: string }> = {
  1: { bg: "#fff8e1", text: "#f57f17", icon: "🥇" },
  2: { bg: "#f5f5f5", text: "#616161", icon: "🥈" },
  3: { bg: "#fbe9e7", text: "#bf360c", icon: "🥉" },
};

const PODIUM_GRADIENTS: Record<number, string> = {
  1: "linear-gradient(180deg, #ffc107, #ff8f00)",
  2: "linear-gradient(180deg, #bdbdbd, #757575)",
  3: "linear-gradient(180deg, #ff8a65, #bf360c)",
};

function LevelBadge({ nivel }: { nivel: number }) {
  const colors = ["#9e9e9e", "#4caf50", "#4caf50", "#ffc107", "#9c27b0"];
  const color = colors[Math.min(nivel - 1, colors.length - 1)];
  return (
    <div
      className="h-6 w-6 rounded-full flex items-center justify-center text-white text-[10px] font-bold shrink-0"
      style={{ background: color }}
    >
      {nivel}
    </div>
  );
}

export function LeaderboardWidget({
  ranking,
  currentUserId,
  isLoading,
  periodo = "semanal",
  onChangePeriodo,
  showPodium = false,
}: LeaderboardWidgetProps) {
  const top3 = showPodium ? ranking.slice(0, 3) : [];
  const rest = showPodium ? ranking.slice(3) : ranking;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Trophy className="h-4 w-4" style={{ color: "#f57f17" }} strokeWidth={2} />
          <h4 className="text-sm font-bold text-foreground">Tabla de Clasificacion</h4>
        </div>
        {onChangePeriodo && (
          <div className="flex gap-1">
            {(["semanal", "mensual", "all_time"] as const).map((p) => (
              <button
                key={p}
                onClick={() => onChangePeriodo(p)}
                className="text-[10px] font-medium px-2 py-1 rounded-full transition-colors"
                style={{
                  background: periodo === p ? "#e8f5e9" : "transparent",
                  color: periodo === p ? "#2e7d32" : "#9e9e9e",
                }}
              >
                {PERIOD_LABELS[p]}
              </button>
            ))}
          </div>
        )}
      </div>

      {isLoading ? (
        <div className="space-y-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-10 rounded-lg bg-gray-100 animate-pulse" />
          ))}
        </div>
      ) : ranking.length === 0 ? (
        <p className="text-xs text-muted-foreground text-center py-4">
          Sin datos de clasificacion aun
        </p>
      ) : (
        <>
          {/* Podium */}
          {showPodium && top3.length > 0 && (
            <div className="flex items-end justify-center gap-3 pt-4 pb-2">
              {/* 2nd place */}
              {top3[1] && (
                <motion.div
                  className="flex flex-col items-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  <LevelBadge nivel={getNivelForXP(top3[1].xp_total).nivel} />
                  <p className="text-[10px] font-semibold mt-1 truncate max-w-[80px] text-center">{top3[1].nombre_display}</p>
                  <p className="text-[9px] text-muted-foreground">{top3[1].xp_total} XP</p>
                  <div className="w-16 h-14 rounded-t-lg mt-1 flex items-center justify-center" style={{ background: PODIUM_GRADIENTS[2] }}>
                    <span className="text-white font-bold text-sm">2</span>
                  </div>
                </motion.div>
              )}

              {/* 1st place */}
              {top3[0] && (
                <motion.div
                  className="flex flex-col items-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  <motion.div
                    animate={{ y: [0, -4, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <Crown className="h-5 w-5 text-amber-500" fill="currentColor" />
                  </motion.div>
                  <LevelBadge nivel={getNivelForXP(top3[0].xp_total).nivel} />
                  <p className="text-[10px] font-bold mt-1 truncate max-w-[80px] text-center">{top3[0].nombre_display}</p>
                  <p className="text-[9px] text-muted-foreground">{top3[0].xp_total} XP</p>
                  <div className="w-16 h-20 rounded-t-lg mt-1 flex items-center justify-center" style={{ background: PODIUM_GRADIENTS[1] }}>
                    <span className="text-white font-bold text-lg">1</span>
                  </div>
                </motion.div>
              )}

              {/* 3rd place */}
              {top3[2] && (
                <motion.div
                  className="flex flex-col items-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  <LevelBadge nivel={getNivelForXP(top3[2].xp_total).nivel} />
                  <p className="text-[10px] font-semibold mt-1 truncate max-w-[80px] text-center">{top3[2].nombre_display}</p>
                  <p className="text-[9px] text-muted-foreground">{top3[2].xp_total} XP</p>
                  <div className="w-16 h-10 rounded-t-lg mt-1 flex items-center justify-center" style={{ background: PODIUM_GRADIENTS[3] }}>
                    <span className="text-white font-bold text-sm">3</span>
                  </div>
                </motion.div>
              )}
            </div>
          )}

          {/* Rest of entries */}
          <div className="space-y-1">
            {(showPodium ? rest : ranking).map((entry, i) => {
              const pos = showPodium ? i + 4 : i + 1;
              const style = POSITION_STYLES[pos];
              const isMe = entry.usuario_id === currentUserId;
              const entryNivel = getNivelForXP(entry.xp_total);

              return (
                <motion.div
                  key={entry.id || i}
                  className="flex items-center gap-3 px-3 py-2 rounded-lg"
                  style={{
                    background: isMe ? "#e8f5e9" : style?.bg ?? "transparent",
                    border: isMe ? "1px solid #a6d96a" : "1px solid transparent",
                  }}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                >
                  <span className="text-sm w-6 text-center">
                    {style?.icon ?? pos}
                  </span>
                  <LevelBadge nivel={entryNivel.nivel} />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold truncate" style={{ color: isMe ? "#2e7d32" : "#1a1a1a" }}>
                      {entry.nombre_display} {isMe && "(Tu)"}
                    </p>
                  </div>
                  {isMe && (
                    <div className="h-full w-0.5 rounded-full bg-[#a6d96a]" />
                  )}
                  <span className="text-[10px] font-bold text-muted-foreground">
                    {entry.xp_total.toLocaleString()} XP
                  </span>
                </motion.div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
