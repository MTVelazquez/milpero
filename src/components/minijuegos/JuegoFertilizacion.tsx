import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import type { MiniGameResult } from "@/types/gamificacion";
import { getMiniGameReward, XP_AMOUNTS } from "@/lib/xpConfig";

interface Props {
  onComplete: (result: MiniGameResult) => void;
}

interface Nutrient {
  name: string;
  symbol: string;
  color: string;
  target: number;
  value: number;
}

export function JuegoFertilizacion({ onComplete }: Props) {
  const [nutrients, setNutrients] = useState<Nutrient[]>([]);
  const [timeLeft, setTimeLeft] = useState(40);
  const startTime = Date.now();

  useEffect(() => {
    setNutrients([
      { name: "Nitrogeno", symbol: "N", color: "#2e7d32", target: 20 + Math.floor(Math.random() * 30), value: 0 },
      { name: "Fosforo", symbol: "P", color: "#1565c0", target: 10 + Math.floor(Math.random() * 25), value: 0 },
      { name: "Potasio", symbol: "K", color: "#e65100", target: 15 + Math.floor(Math.random() * 25), value: 0 },
    ]);
  }, []);

  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) { clearInterval(timer); return 0; }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (timeLeft === 0) finishGame();
  }, [timeLeft]);

  const handleChange = (idx: number, delta: number) => {
    setNutrients((prev) =>
      prev.map((n, i) => i === idx ? { ...n, value: Math.max(0, Math.min(60, n.value + delta)) } : n)
    );
  };

  const finishGame = () => {
    const totalError = nutrients.reduce((acc, n) => acc + Math.abs(n.value - n.target), 0);
    const maxError = nutrients.reduce((acc, n) => acc + n.target, 0);
    const puntuacion = Math.round(Math.max(0, (1 - totalError / maxError)) * 100);
    const { xp, monedas } = getMiniGameReward(XP_AMOUNTS.minijuego_fertilizacion, puntuacion);
    onComplete({ puntuacion, tiempoMs: Date.now() - startTime, xpGanado: xp, monedasGanadas: monedas });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-sm font-bold" style={{ color: timeLeft <= 10 ? "#c62828" : "#2e7d32" }}>
          ⏱ {timeLeft}s
        </span>
        <span className="text-[10px] text-muted-foreground font-semibold">
          🧪 Mezcla el fertilizante perfecto
        </span>
      </div>

      <p className="text-xs text-muted-foreground text-center">
        Ajusta cada nutriente para igualar la formula objetivo. Usa + y - para ajustar.
      </p>

      {/* Target formula */}
      <div className="flex items-center justify-center gap-4 py-3 rounded-xl" style={{ background: "#f5f5f5", border: "1px dashed #bdbdbd" }}>
        <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Objetivo:</span>
        {nutrients.map((n) => (
          <span key={n.symbol} className="text-sm font-bold" style={{ color: n.color }}>
            {n.symbol}: {n.target}
          </span>
        ))}
      </div>

      {/* Nutrient sliders */}
      <div className="space-y-5">
        {nutrients.map((n, idx) => {
          const diff = Math.abs(n.value - n.target);
          const isClose = diff <= 3;
          const isExact = diff === 0;

          return (
            <div key={n.symbol}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-bold" style={{ color: n.color }}>
                  {n.symbol} — {n.name}
                </span>
                <span className="text-xs font-bold" style={{ color: isExact ? "#4caf50" : isClose ? "#ff9800" : "#1a1a1a" }}>
                  {n.value} {isExact ? "✓" : isClose ? "≈" : ""}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleChange(idx, -5)}
                  className="h-8 w-8 rounded-full border flex items-center justify-center text-lg font-bold hover:bg-gray-50 active:scale-95 transition-all"
                >
                  −
                </button>
                <div className="flex-1 h-4 rounded-full bg-gray-100 relative overflow-hidden">
                  {/* Target marker */}
                  <div
                    className="absolute top-0 h-full w-0.5 bg-black/30 z-10"
                    style={{ left: `${(n.target / 60) * 100}%` }}
                  />
                  {/* Current value */}
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: n.color }}
                    animate={{ width: `${(n.value / 60) * 100}%` }}
                    transition={{ duration: 0.2 }}
                  />
                </div>
                <button
                  onClick={() => handleChange(idx, 5)}
                  className="h-8 w-8 rounded-full border flex items-center justify-center text-lg font-bold hover:bg-gray-50 active:scale-95 transition-all"
                >
                  +
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Submit */}
      <motion.button
        className="w-full py-3 rounded-full text-white font-bold text-sm"
        style={{ background: "linear-gradient(135deg, #4caf50, #2e7d32)" }}
        onClick={finishGame}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        Aplicar fertilizante 🌿
      </motion.button>
    </div>
  );
}
