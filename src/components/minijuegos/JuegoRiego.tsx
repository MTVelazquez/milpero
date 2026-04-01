import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import type { MiniGameResult } from "@/types/gamificacion";
import { getMiniGameReward, XP_AMOUNTS } from "@/lib/xpConfig";

interface Props {
  onComplete: (result: MiniGameResult) => void;
}

interface Zone {
  id: number;
  x: number;
  y: number;
  thirst: number; // 0-100, higher = more thirsty
  watered: number; // how much water applied
  target: number;  // how much needed
}

export function JuegoRiego({ onComplete }: Props) {
  const [zones, setZones] = useState<Zone[]>([]);
  const [waterLeft, setWaterLeft] = useState(100);
  const [timeLeft, setTimeLeft] = useState(30);
  const [started, setStarted] = useState(false);
  const startTime = Date.now();

  // Generate random zones on mount
  useEffect(() => {
    const generated: Zone[] = Array.from({ length: 6 }, (_, i) => ({
      id: i,
      x: 15 + (i % 3) * 30,
      y: 20 + Math.floor(i / 3) * 35,
      thirst: 30 + Math.floor(Math.random() * 60),
      watered: 0,
      target: 15 + Math.floor(Math.random() * 25),
    }));
    setZones(generated);
    setStarted(true);
  }, []);

  // Timer countdown
  useEffect(() => {
    if (!started || timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timer);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [started]);

  // Auto-end when time runs out
  useEffect(() => {
    if (timeLeft === 0 && started) {
      finishGame();
    }
  }, [timeLeft]);

  const handleWaterZone = useCallback((zoneId: number) => {
    if (waterLeft <= 0 || timeLeft <= 0) return;
    const amount = 10;
    setWaterLeft((w) => Math.max(0, w - amount));
    setZones((prev) =>
      prev.map((z) => z.id === zoneId ? { ...z, watered: Math.min(z.target + 10, z.watered + amount) } : z)
    );
  }, [waterLeft, timeLeft]);

  const finishGame = useCallback(() => {
    const score = zones.reduce((acc, z) => {
      const accuracy = z.target > 0 ? Math.max(0, 1 - Math.abs(z.watered - z.target) / z.target) : 0;
      return acc + accuracy;
    }, 0);
    const puntuacion = Math.round((score / zones.length) * 100);
    const { xp, monedas } = getMiniGameReward(XP_AMOUNTS.minijuego_riego, puntuacion);
    onComplete({
      puntuacion,
      tiempoMs: Date.now() - startTime,
      xpGanado: xp,
      monedasGanadas: monedas,
    });
  }, [zones, onComplete]);

  const allWatered = zones.every((z) => z.watered >= z.target * 0.8);

  return (
    <div className="space-y-4">
      {/* Timer + Water tank */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold" style={{ color: timeLeft <= 10 ? "#c62828" : "#2e7d32" }}>
            ⏱ {timeLeft}s
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm">💧</span>
          <div className="w-24 h-2 rounded-full bg-gray-200 overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-blue-400"
              animate={{ width: `${waterLeft}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
          <span className="text-[10px] font-bold text-muted-foreground">{waterLeft}%</span>
        </div>
      </div>

      <p className="text-xs text-muted-foreground text-center">
        Toca cada zona para regarla. Llena cada planta hasta su nivel objetivo.
      </p>

      {/* Game field */}
      <div className="relative w-full h-[250px] rounded-2xl overflow-hidden" style={{ background: "linear-gradient(180deg, #e8f5e9, #c8e6c9)" }}>
        {zones.map((zone) => {
          const filled = zone.target > 0 ? Math.min(1, zone.watered / zone.target) : 0;
          const isGood = filled >= 0.8 && filled <= 1.2;
          const isOver = filled > 1.2;

          return (
            <motion.button
              key={zone.id}
              className="absolute flex flex-col items-center"
              style={{ left: `${zone.x}%`, top: `${zone.y}%`, transform: "translate(-50%, -50%)" }}
              onClick={() => handleWaterZone(zone.id)}
              whileTap={{ scale: 0.9 }}
              disabled={waterLeft <= 0 || timeLeft <= 0}
            >
              {/* Plant icon */}
              <span className="text-2xl">{isGood ? "🌿" : isOver ? "💦" : "🥀"}</span>
              {/* Water level bar */}
              <div className="w-12 h-2 rounded-full bg-white/50 mt-1 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-200"
                  style={{
                    width: `${Math.min(100, filled * 100)}%`,
                    background: isGood ? "#4caf50" : isOver ? "#1565c0" : "#ff9800",
                  }}
                />
              </div>
              <span className="text-[8px] font-bold mt-0.5" style={{ color: isGood ? "#2e7d32" : "#e65100" }}>
                {zone.watered}/{zone.target}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Finish button */}
      {(allWatered || waterLeft <= 0) && timeLeft > 0 && (
        <motion.button
          className="w-full py-2 rounded-full text-white font-bold text-sm"
          style={{ background: "linear-gradient(135deg, #4caf50, #2e7d32)" }}
          onClick={finishGame}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.02 }}
        >
          Terminar riego ✓
        </motion.button>
      )}
    </div>
  );
}
