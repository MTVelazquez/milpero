import { motion, AnimatePresence } from "framer-motion";
import { getLevelUpNarrative } from "@/lib/narrativeEngine";

interface LevelUpCelebrationProps {
  nivel: number;
  nombre: string;
  show: boolean;
  onDismiss: () => void;
}

export function LevelUpCelebration({ nivel, nombre, show, onDismiss }: LevelUpCelebrationProps) {
  const narrative = getLevelUpNarrative(nivel, nombre);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onDismiss}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />

          {/* Content */}
          <motion.div
            className="relative z-10 text-center p-8 rounded-3xl max-w-sm mx-4"
            style={{
              background: "linear-gradient(135deg, #1b5e20, #2e7d32, #4caf50)",
              boxShadow: "0 20px 60px rgba(27, 94, 32, 0.4)",
            }}
            initial={{ scale: 0.5, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.8, y: 30 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Stars animation */}
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute text-2xl"
                style={{
                  top: `${10 + Math.random() * 30}%`,
                  left: `${10 + Math.random() * 80}%`,
                }}
                initial={{ scale: 0, opacity: 0 }}
                animate={{
                  scale: [0, 1.5, 0],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 1.5,
                  delay: 0.2 + i * 0.15,
                  repeat: Infinity,
                  repeatDelay: 2,
                }}
              >
                ✨
              </motion.div>
            ))}

            <motion.p
              className="text-5xl mb-4"
              initial={{ scale: 0 }}
              animate={{ scale: [0, 1.3, 1] }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              🏆
            </motion.p>

            <motion.h2
              className="text-2xl font-bold text-white mb-1"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.4 }}
            >
              Nivel {nivel}
            </motion.h2>

            <motion.p
              className="text-lg font-semibold text-sg-accent mb-4"
              style={{ color: "#a6d96a" }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.4 }}
            >
              {nombre}
            </motion.p>

            <motion.p
              className="text-sm text-white/80 mb-6 leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.4 }}
            >
              {narrative}
            </motion.p>

            <motion.button
              className="px-6 py-2.5 rounded-xl text-sm font-bold transition-colors"
              style={{
                background: "var(--sg-accent, #a6d96a)",
                color: "#1b5e20",
              }}
              onClick={onDismiss}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.4 }}
            >
              Continuar
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
