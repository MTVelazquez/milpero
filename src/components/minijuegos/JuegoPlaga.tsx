import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { MiniGameResult } from "@/types/gamificacion";
import { getMiniGameReward, XP_AMOUNTS } from "@/lib/xpConfig";

interface Props {
  onComplete: (result: MiniGameResult) => void;
}

interface Bug {
  id: number;
  x: number;
  y: number;
  emoji: string;
  spawnTime: number;
}

const BUG_EMOJIS = ["🐛", "🪲", "🦗", "🐜", "🪳"];

export function JuegoPlaga({ onComplete }: Props) {
  const [bugs, setBugs] = useState<Bug[]>([]);
  const [caught, setCaught] = useState(0);
  const [spawned, setSpawned] = useState(0);
  const [missed, setMissed] = useState(0);
  const [timeLeft, setTimeLeft] = useState(25);
  const [squashes, setSquashes] = useState<{ id: number; x: number; y: number }[]>([]);
  const bugIdRef = useRef(0);
  const startTimeRef = useRef(Date.now());
  const spawnTimersRef = useRef<Set<ReturnType<typeof setTimeout>>>(new Set());

  // Spawn bugs
  useEffect(() => {
    if (timeLeft <= 0) return;
    const interval = setInterval(() => {
      const id = bugIdRef.current++;
      const newBug: Bug = {
        id,
        x: 10 + Math.random() * 80,
        y: 10 + Math.random() * 80,
        emoji: BUG_EMOJIS[Math.floor(Math.random() * BUG_EMOJIS.length)],
        spawnTime: Date.now(),
      };
      setBugs((prev) => [...prev, newBug]);
      setSpawned((s) => s + 1);

      // Auto-remove after 2.5s if not caught
      const timer = setTimeout(() => {
        spawnTimersRef.current.delete(timer);
        setBugs((prev) => {
          const still = prev.find((b) => b.id === id);
          if (still) setMissed((m) => m + 1);
          return prev.filter((b) => b.id !== id);
        });
      }, 2500);
      spawnTimersRef.current.add(timer);
    }, 800 + Math.random() * 600);

    return () => {
      clearInterval(interval);
      spawnTimersRef.current.forEach((t) => clearTimeout(t));
      spawnTimersRef.current.clear();
    };
  }, [timeLeft]);

  // Timer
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

  // End game
  useEffect(() => {
    if (timeLeft === 0) {
      const endTimer = setTimeout(() => {
        const total = caught + missed;
        const puntuacion = total > 0 ? Math.round((caught / Math.max(1, total)) * 100) : 0;
        const { xp, monedas } = getMiniGameReward(XP_AMOUNTS.minijuego_plaga, puntuacion);
        onComplete({ puntuacion, tiempoMs: Date.now() - startTimeRef.current, xpGanado: xp, monedasGanadas: monedas });
      }, 500);
      return () => clearTimeout(endTimer);
    }
  }, [timeLeft]);

  const squashTimersRef = useRef<Set<ReturnType<typeof setTimeout>>>(new Set());
  useEffect(() => {
    return () => {
      squashTimersRef.current.forEach((t) => clearTimeout(t));
      squashTimersRef.current.clear();
    };
  }, []);

  const handleCatchBug = useCallback((bugId: number, x: number, y: number) => {
    setBugs((prev) => prev.filter((b) => b.id !== bugId));
    setCaught((c) => c + 1);
    setSquashes((prev) => [...prev, { id: bugId, x, y }]);
    const timer = setTimeout(() => {
      squashTimersRef.current.delete(timer);
      setSquashes((prev) => prev.filter((s) => s.id !== bugId));
    }, 600);
    squashTimersRef.current.add(timer);
  }, []);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm font-bold" style={{ color: timeLeft <= 8 ? "#c62828" : "#2e7d32" }}>
          ⏱ {timeLeft}s
        </span>
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold text-[#2e7d32]">🎯 {caught} atrapados</span>
          <span className="text-xs font-bold text-[#c62828]">💨 {missed} escapados</span>
        </div>
      </div>

      <p className="text-xs text-muted-foreground text-center">
        Toca las plagas antes de que escapen de tu campo!
      </p>

      {/* Game field */}
      <div
        className="relative w-full h-[280px] rounded-2xl overflow-hidden cursor-crosshair"
        style={{ background: "linear-gradient(180deg, #e8f5e9 0%, #a5d6a7 50%, #81c784 100%)" }}
      >
        {/* Grass texture lines */}
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i} className="absolute w-full h-px bg-[#66bb6a]/20" style={{ top: `${12 + i * 12}%` }} />
        ))}

        <AnimatePresence>
          {bugs.map((bug) => (
            <motion.button
              key={bug.id}
              className="absolute text-2xl select-none"
              style={{ left: `${bug.x}%`, top: `${bug.y}%`, transform: "translate(-50%, -50%)" }}
              onClick={() => handleCatchBug(bug.id, bug.x, bug.y)}
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: [0, 1.2, 1], rotate: 0 }}
              exit={{ scale: 0, rotate: 180 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              whileTap={{ scale: 0.5 }}
            >
              {bug.emoji}
            </motion.button>
          ))}
        </AnimatePresence>

        {/* Squash effects */}
        <AnimatePresence>
          {squashes.map((s) => (
            <motion.div
              key={`squash-${s.id}`}
              className="absolute text-xl pointer-events-none"
              style={{ left: `${s.x}%`, top: `${s.y}%`, transform: "translate(-50%, -50%)" }}
              initial={{ scale: 1.5, opacity: 1 }}
              animate={{ scale: 2.5, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              💥
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Combo counter */}
        {caught > 0 && caught % 3 === 0 && (
          <motion.div
            className="absolute top-4 left-1/2 -translate-x-1/2 text-amber-500 font-bold text-lg"
            initial={{ scale: 0, y: 10 }}
            animate={{ scale: [0, 1.5, 1], y: 0 }}
            transition={{ duration: 0.4 }}
          >
            COMBO x{Math.floor(caught / 3)}! 🔥
          </motion.div>
        )}
      </div>
    </div>
  );
}
