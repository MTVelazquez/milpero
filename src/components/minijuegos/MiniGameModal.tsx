import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Trophy, Zap } from "lucide-react";
import type { MiniGameType, MiniGameResult } from "@/types/gamificacion";
import { JuegoRiego } from "./JuegoRiego";
import { JuegoPlaga } from "./JuegoPlaga";
import { JuegoDiagnostico } from "./JuegoDiagnostico";
import { JuegoFertilizacion } from "./JuegoFertilizacion";

interface MiniGameModalProps {
  tipo: MiniGameType;
  alertTitle?: string;
  onComplete: (result: MiniGameResult) => void;
  onCancel: () => void;
}

const GAME_TITLES: Record<MiniGameType, string> = {
  riego: "💧 Riego de Emergencia",
  plaga: "🐛 Caza de Plagas",
  diagnostico: "🔬 Diagnostico Vegetal",
  fertilizacion: "🧪 Mezcla de Fertilizante",
  trivia: "📚 Trivia del Campo",
  clima: "🌦️ Prediccion Climatica",
};

export function MiniGameModal({ tipo, alertTitle, onComplete, onCancel }: MiniGameModalProps) {
  const [phase, setPhase] = useState<"playing" | "results">("playing");
  const [result, setResult] = useState<MiniGameResult | null>(null);

  const handleGameEnd = (res: MiniGameResult) => {
    setResult(res);
    setPhase("results");
  };

  const handleClaim = () => {
    if (result) onComplete(result);
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {/* Backdrop */}
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={phase === "playing" ? onCancel : undefined} />

        <motion.div
          className="relative w-full max-w-lg rounded-3xl overflow-hidden"
          style={{ background: "#f8faf5", border: "2px solid rgba(166,217,106,0.3)" }}
          initial={{ scale: 0.8, y: 40 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.8, y: 40 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-3 border-b border-[#e8f5e9]"
            style={{ background: "linear-gradient(90deg, #2e7d32, #4caf50)" }}>
            <div>
              <h2 className="text-white font-bold text-sm">{GAME_TITLES[tipo]}</h2>
              {alertTitle && <p className="text-white/70 text-[10px]">{alertTitle}</p>}
            </div>
            {phase === "playing" && (
              <button onClick={onCancel} className="text-white/60 hover:text-white transition-colors">
                <X className="h-5 w-5" />
              </button>
            )}
          </div>

          {/* Game area */}
          <div className="p-5 min-h-[350px]">
            {phase === "playing" && (
              <>
                {tipo === "riego" && <JuegoRiego onComplete={handleGameEnd} />}
                {tipo === "plaga" && <JuegoPlaga onComplete={handleGameEnd} />}
                {tipo === "diagnostico" && <JuegoDiagnostico onComplete={handleGameEnd} />}
                {tipo === "fertilizacion" && <JuegoFertilizacion onComplete={handleGameEnd} />}
                {/* trivia and clima can reuse diagnostico pattern */}
                {(tipo === "trivia" || tipo === "clima") && <JuegoDiagnostico onComplete={handleGameEnd} />}
              </>
            )}

            {phase === "results" && result && (
              <motion.div
                className="flex flex-col items-center justify-center text-center gap-4 py-6"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <motion.div
                  animate={{ rotate: [0, -10, 10, -5, 5, 0] }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  <Trophy className="h-16 w-16 text-amber-500" strokeWidth={1.5} />
                </motion.div>

                <div>
                  <h3 className="text-2xl font-serif font-bold text-foreground">
                    {result.puntuacion >= 80 ? "Excelente!" : result.puntuacion >= 50 ? "Bien hecho!" : "Buen intento!"}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Puntuacion: {result.puntuacion}/100
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <motion.div
                    className="flex items-center gap-1.5 bg-[#e8f5e9] text-[#2e7d32] font-bold px-4 py-2 rounded-xl"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.3, type: "spring", stiffness: 300 }}
                  >
                    <Zap className="h-5 w-5" />
                    <span className="text-lg">+{result.xpGanado} XP</span>
                  </motion.div>
                  <motion.div
                    className="flex items-center gap-1.5 bg-amber-50 text-amber-700 font-bold px-4 py-2 rounded-xl"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.4, type: "spring", stiffness: 300 }}
                  >
                    <span className="text-lg">🪙 +{result.monedasGanadas}</span>
                  </motion.div>
                </div>

                <motion.button
                  className="mt-2 px-8 py-3 rounded-full text-white font-bold text-sm"
                  style={{ background: "linear-gradient(135deg, #4caf50, #2e7d32)" }}
                  onClick={handleClaim}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.3 }}
                >
                  Reclamar recompensa ✨
                </motion.button>
              </motion.div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
