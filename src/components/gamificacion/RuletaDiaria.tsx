import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles } from "lucide-react";
import { RULETA_PREMIOS } from "@/lib/xpConfig";
import type { RuletaPremio } from "@/types/gamificacion";

interface RuletaDiariaProps {
  open: boolean;
  onClose: () => void;
  onClaim: (premio: RuletaPremio) => void;
}

export function RuletaDiaria({ open, onClose, onClaim }: RuletaDiariaProps) {
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [result, setResult] = useState<RuletaPremio | null>(null);

  const segmentAngle = 360 / RULETA_PREMIOS.length;

  const handleSpin = useCallback(() => {
    if (spinning) return;
    setSpinning(true);
    setResult(null);

    // Pick random prize
    const idx = Math.floor(Math.random() * RULETA_PREMIOS.length);
    const premio = RULETA_PREMIOS[idx];

    // Calculate rotation: multiple full spins + land on prize
    const targetAngle = 360 * 5 + (360 - idx * segmentAngle - segmentAngle / 2);
    setRotation(targetAngle);

    setTimeout(() => {
      setSpinning(false);
      setResult(premio);
    }, 3500);
  }, [spinning, segmentAngle]);

  const handleClaim = () => {
    if (result) {
      onClaim(result);
    }
  };

  if (!open) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={!spinning ? onClose : undefined} />

        <motion.div
          className="relative w-full max-w-sm rounded-3xl p-6 overflow-hidden"
          style={{ background: "linear-gradient(180deg, #1b5e20, #0d3f13)", border: "2px solid rgba(166,217,106,0.3)" }}
          initial={{ scale: 0.8, y: 40 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.8, y: 40 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Close */}
          {!spinning && (
            <button onClick={onClose} className="absolute top-4 right-4 text-white/40 hover:text-white z-10">
              <X className="h-5 w-5" />
            </button>
          )}

          {/* Title */}
          <div className="text-center mb-4">
            <h2 className="text-xl font-serif font-bold text-white flex items-center justify-center gap-2">
              <Sparkles className="h-5 w-5 text-amber-400" />
              Cosecha del Dia
              <Sparkles className="h-5 w-5 text-amber-400" />
            </h2>
            <p className="text-xs text-white/50 mt-1">Gira la ruleta para tu premio diario</p>
          </div>

          {/* Wheel */}
          <div className="relative w-64 h-64 mx-auto mb-4">
            {/* Pointer */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1 z-10 text-2xl">
              ▼
            </div>

            {/* Spinning wheel */}
            <motion.svg
              viewBox="0 0 200 200"
              className="w-full h-full"
              animate={{ rotate: rotation }}
              transition={{ duration: 3.5, ease: [0.2, 0, 0.1, 1] }}
            >
              {RULETA_PREMIOS.map((premio, i) => {
                const startAngle = i * segmentAngle;
                const endAngle = startAngle + segmentAngle;
                const startRad = (startAngle * Math.PI) / 180;
                const endRad = (endAngle * Math.PI) / 180;

                const x1 = 100 + 90 * Math.cos(startRad);
                const y1 = 100 + 90 * Math.sin(startRad);
                const x2 = 100 + 90 * Math.cos(endRad);
                const y2 = 100 + 90 * Math.sin(endRad);

                const largeArc = segmentAngle > 180 ? 1 : 0;
                const path = `M100,100 L${x1},${y1} A90,90 0 ${largeArc},1 ${x2},${y2} Z`;

                // Label position
                const midAngle = ((startAngle + endAngle) / 2) * Math.PI / 180;
                const labelX = 100 + 55 * Math.cos(midAngle);
                const labelY = 100 + 55 * Math.sin(midAngle);

                return (
                  <g key={i}>
                    <path d={path} fill={premio.color} stroke="white" strokeWidth="1" opacity={0.85} />
                    <text
                      x={labelX}
                      y={labelY}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fill="white"
                      fontSize="10"
                      fontWeight="bold"
                      transform={`rotate(${(startAngle + endAngle) / 2} ${labelX} ${labelY})`}
                    >
                      {premio.icono}
                    </text>
                  </g>
                );
              })}
              {/* Center circle */}
              <circle cx="100" cy="100" r="18" fill="#1b5e20" stroke="white" strokeWidth="2" />
              <text x="100" y="100" textAnchor="middle" dominantBaseline="middle" fill="white" fontSize="14">
                🌱
              </text>
            </motion.svg>
          </div>

          {/* Result */}
          <AnimatePresence>
            {result && !spinning && (
              <motion.div
                className="text-center space-y-3"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="text-3xl">{result.icono}</p>
                <p className="text-white font-bold text-lg">{result.label}</p>
                <motion.button
                  className="px-8 py-3 rounded-full text-white font-bold text-sm"
                  style={{ background: "linear-gradient(135deg, #ffc107, #ff8f00)" }}
                  onClick={handleClaim}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Reclamar! ✨
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Spin button */}
          {!result && !spinning && (
            <motion.button
              className="w-full py-3 rounded-full text-white font-bold text-sm"
              style={{ background: "linear-gradient(135deg, #ffc107, #ff8f00)" }}
              onClick={handleSpin}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              animate={{ boxShadow: ["0 0 0 0 rgba(255,193,7,0)", "0 0 0 8px rgba(255,193,7,0.3)", "0 0 0 0 rgba(255,193,7,0)"] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              🎰 Girar Ruleta
            </motion.button>
          )}

          {spinning && (
            <p className="text-center text-white/60 text-sm animate-pulse">
              Girando...
            </p>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
