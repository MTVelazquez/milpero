import { motion } from "framer-motion";
import type { PlantaEmocion } from "@/types/gamificacion";

interface PlantaGuardianaProps {
  nivel: number;
  emotion: PlantaEmocion;
  size?: "sm" | "md" | "lg";
  onClick?: () => void;
  showSpeech?: boolean;
  speechText?: string;
}

const SIZE_MAP = { sm: 48, md: 80, lg: 120 };

// Eye expressions per emotion
const EYES: Record<PlantaEmocion, { left: string; right: string }> = {
  feliz: { left: "M-3,-1 Q-3,-4 0,-4 Q3,-4 3,-1", right: "M-3,-1 Q-3,-4 0,-4 Q3,-4 3,-1" },
  neutral: { left: "M-2,0 a2,2 0 1,0 4,0 a2,2 0 1,0 -4,0", right: "M-2,0 a2,2 0 1,0 4,0 a2,2 0 1,0 -4,0" },
  triste: { left: "M-2,0 a2,2 0 1,0 4,0 a2,2 0 1,0 -4,0", right: "M-2,0 a2,2 0 1,0 4,0 a2,2 0 1,0 -4,0" },
  emocionada: { left: "M-3,0 L0,-4 L3,0", right: "M-3,0 L0,-4 L3,0" },
  dormida: { left: "M-3,0 L3,0", right: "M-3,0 L3,0" },
  preocupada: { left: "M-2,0 a2,2 0 1,0 4,0 a2,2 0 1,0 -4,0", right: "M-2,0 a2,2 0 1,0 4,0 a2,2 0 1,0 -4,0" },
  celebrando: { left: "M-3,0 L0,-4 L3,0", right: "M-3,0 L0,-4 L3,0" },
};

const MOUTH: Record<PlantaEmocion, string> = {
  feliz: "M-4,2 Q0,7 4,2",
  neutral: "M-3,3 L3,3",
  triste: "M-4,5 Q0,1 4,5",
  emocionada: "M-5,2 Q0,8 5,2",
  dormida: "M-2,3 Q0,5 2,3",
  preocupada: "M-4,4 Q0,2 4,4",
  celebrando: "M-5,1 Q0,9 5,1",
};

export function PlantaGuardiana({ nivel, emotion, size = "md", onClick, showSpeech, speechText }: PlantaGuardianaProps) {
  const px = SIZE_MAP[size];
  const stage = Math.min(5, Math.max(1, nivel));

  // Colors get richer with level
  const stemColor = `hsl(${105 + stage * 5}, ${50 + stage * 8}%, ${30 + stage * 3}%)`;
  const leafColor = `hsl(${100 + stage * 8}, ${40 + stage * 10}%, ${32 + stage * 5}%)`;
  const potColor = stage >= 4 ? "#c8a96e" : stage >= 3 ? "#8d6e63" : "#a1887f";

  // Growth: more leaves, taller stem, flowers at high levels
  const stemHeight = 20 + stage * 8;
  const leafCount = Math.min(stage + 1, 5);
  const hasFlowers = stage >= 4;
  const hasFruit = stage >= 5;

  const isHappy = emotion === 'feliz' || emotion === 'emocionada' || emotion === 'celebrando';
  const isSad = emotion === 'triste';
  const isDormida = emotion === 'dormida';

  return (
    <div className="relative inline-flex flex-col items-center" style={{ cursor: onClick ? 'pointer' : 'default' }} onClick={onClick}>
      {/* Speech bubble */}
      {showSpeech && speechText && (
        <motion.div
          className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] font-semibold px-2 py-1 rounded-full z-10"
          style={{ background: "rgba(255,253,248,0.9)", border: "1px solid rgba(166,217,106,0.3)", color: "#2e7d32" }}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {speechText}
        </motion.div>
      )}

      <motion.svg
        width={px}
        height={px}
        viewBox="0 0 80 80"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        whileHover={onClick ? { scale: 1.1 } : undefined}
        whileTap={onClick ? { scale: 0.95 } : undefined}
      >
        {/* Pot */}
        <motion.g
          animate={isHappy ? { y: [0, -2, 0] } : isSad ? { rotate: [-1, 1, -1] } : isDormida ? { y: [0, 1, 0] } : {}}
          transition={{ duration: isHappy ? 1.5 : 3, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "40px 60px" }}
        >
          {/* Pot body */}
          <path d={`M25,58 L28,72 L52,72 L55,58 Z`} fill={potColor} />
          <path d={`M23,55 L57,55 L55,58 L25,58 Z`} fill={potColor} opacity={0.8} />
          {/* Pot rim highlight */}
          <rect x="24" y="55" width="32" height="2" rx="1" fill="white" opacity={0.2} />

          {/* Stem */}
          <motion.path
            d={`M40,55 Q40,${55 - stemHeight * 0.5} 40,${55 - stemHeight}`}
            stroke={stemColor}
            strokeWidth={stage >= 3 ? 3 : 2}
            fill="none"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Breathing/swaying leaves container */}
          <motion.g
            animate={!isDormida ? { rotate: [-1, 1, -1] } : {}}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "40px 40px" }}
          >
            {/* Leaves — more as level increases */}
            {leafCount >= 1 && (
              <motion.ellipse cx="30" cy={50 - stemHeight * 0.3} rx={8 + stage} ry={4 + stage * 0.5} fill={leafColor}
                initial={{ scale: 0 }} animate={{ scale: 1 }}
                transition={{ delay: 0.3, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: `40px ${50 - stemHeight * 0.3}px` }}
                transform={`rotate(-25 40 ${50 - stemHeight * 0.3})`}
              />
            )}
            {leafCount >= 2 && (
              <motion.ellipse cx="50" cy={48 - stemHeight * 0.4} rx={8 + stage} ry={4 + stage * 0.5} fill={leafColor}
                initial={{ scale: 0 }} animate={{ scale: 1 }}
                transition={{ delay: 0.4, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: `40px ${48 - stemHeight * 0.4}px` }}
                transform={`rotate(25 40 ${48 - stemHeight * 0.4})`}
              />
            )}
            {leafCount >= 3 && (
              <motion.ellipse cx="40" cy={45 - stemHeight * 0.6} rx={6 + stage} ry={8 + stage} fill={leafColor}
                initial={{ scale: 0 }} animate={{ scale: 1 }}
                transition={{ delay: 0.5, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              />
            )}
            {leafCount >= 4 && (
              <motion.ellipse cx="32" cy={42 - stemHeight * 0.5} rx={6 + stage * 0.5} ry={3 + stage * 0.5} fill={leafColor} opacity={0.8}
                initial={{ scale: 0 }} animate={{ scale: 1 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                transform={`rotate(-40 40 ${42 - stemHeight * 0.5})`}
              />
            )}
            {leafCount >= 5 && (
              <motion.ellipse cx="48" cy={40 - stemHeight * 0.55} rx={6 + stage * 0.5} ry={3 + stage * 0.5} fill={leafColor} opacity={0.8}
                initial={{ scale: 0 }} animate={{ scale: 1 }}
                transition={{ delay: 0.7, duration: 0.5 }}
                transform={`rotate(40 40 ${40 - stemHeight * 0.55})`}
              />
            )}

            {/* Flowers at level 4+ */}
            {hasFlowers && (
              <>
                <motion.circle cx="34" cy={38 - stemHeight * 0.5} r="3" fill="#ffeb3b"
                  animate={{ scale: [1, 1.15, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <motion.circle cx="46" cy={35 - stemHeight * 0.6} r="2.5" fill="#ff9800"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
                />
              </>
            )}

            {/* Fruit at level 5 */}
            {hasFruit && (
              <motion.circle cx="40" cy={30 - stemHeight * 0.4} r="4" fill="#e53935"
                animate={{ y: [0, -1, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            )}
          </motion.g>

          {/* Face on pot */}
          <g transform="translate(40, 63)">
            {/* Eyes */}
            <g transform="translate(-5, 0)">
              <path d={EYES[emotion].left} fill="none" stroke="#5d4037" strokeWidth="1.5" strokeLinecap="round" />
            </g>
            <g transform="translate(5, 0)">
              <path d={EYES[emotion].right} fill="none" stroke="#5d4037" strokeWidth="1.5" strokeLinecap="round" />
            </g>
            {/* Blink animation for non-sleeping */}
            {!isDormida && (
              <motion.g
                animate={{ scaleY: [1, 0.1, 1] }}
                transition={{ duration: 0.15, repeat: Infinity, repeatDelay: 4 }}
                style={{ transformOrigin: "0px 0px" }}
              >
                <rect x="-8" y="-3" width="4" height="4" fill={potColor} />
                <rect x="4" y="-3" width="4" height="4" fill={potColor} />
              </motion.g>
            )}
            {/* Mouth */}
            <path d={MOUTH[emotion]} fill="none" stroke="#5d4037" strokeWidth="1.2" strokeLinecap="round" />
            {/* Blush when happy */}
            {isHappy && (
              <>
                <circle cx="-8" cy="3" r="2" fill="#ffab91" opacity={0.4} />
                <circle cx="8" cy="3" r="2" fill="#ffab91" opacity={0.4} />
              </>
            )}
          </g>

          {/* Celebration sparkles */}
          {emotion === 'celebrando' && (
            <>
              <motion.circle cx="25" cy="20" r="2" fill="#ffc107"
                animate={{ opacity: [0, 1, 0], y: [0, -8], scale: [0.5, 1, 0.5] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: 0 }}
              />
              <motion.circle cx="55" cy="18" r="1.5" fill="#ff9800"
                animate={{ opacity: [0, 1, 0], y: [0, -6], scale: [0.5, 1, 0.5] }}
                transition={{ duration: 1.2, repeat: Infinity, delay: 0.5 }}
              />
              <motion.circle cx="40" cy="15" r="2" fill="#e91e63"
                animate={{ opacity: [0, 1, 0], y: [0, -10], scale: [0.5, 1, 0.5] }}
                transition={{ duration: 1.8, repeat: Infinity, delay: 0.3 }}
              />
            </>
          )}

          {/* Sad rain drops */}
          {isSad && (
            <>
              <motion.circle cx="35" cy="50" r="1" fill="#90caf9"
                animate={{ y: [0, 15], opacity: [0.8, 0] }}
                transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
              />
              <motion.circle cx="45" cy="48" r="1" fill="#90caf9"
                animate={{ y: [0, 15], opacity: [0.8, 0] }}
                transition={{ duration: 1.2, repeat: Infinity, delay: 0.7 }}
              />
            </>
          )}

          {/* Zzz for sleeping */}
          {isDormida && (
            <motion.text
              x="52" y="30" fontSize="8" fill="#9e9e9e" fontWeight="bold"
              animate={{ opacity: [0, 1, 0], y: [30, 22] }}
              transition={{ duration: 2.5, repeat: Infinity }}
            >
              z
            </motion.text>
          )}
        </motion.g>
      </motion.svg>
    </div>
  );
}
