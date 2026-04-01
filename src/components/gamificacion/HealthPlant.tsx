import { motion } from "framer-motion";

interface HealthPlantProps {
  ndvi: number;
  size?: number;
  showLabel?: boolean;
}

/** Animated SVG plant that reflects NDVI health (green vibrant → wilted) */
export function HealthPlant({ ndvi, size = 120, showLabel = true }: HealthPlantProps) {
  const health = Math.max(0, Math.min(1, ndvi));
  const stemColor = `hsl(${100 + health * 30}, ${40 + health * 40}%, ${25 + health * 20}%)`;
  const leafColor = `hsl(${90 + health * 40}, ${30 + health * 50}%, ${30 + health * 25}%)`;
  const leafScale = 0.5 + health * 0.5;
  const droop = (1 - health) * 15;

  const label = health >= 0.7 ? "Excelente" : health >= 0.55 ? "Buena" : health >= 0.4 ? "Moderada" : health >= 0.25 ? "Debil" : "Critica";
  const labelColor = health >= 0.7 ? "#2e7d32" : health >= 0.55 ? "#4caf50" : health >= 0.4 ? "#f9a825" : health >= 0.25 ? "#ef6c00" : "#c62828";

  const isHealthy = health >= 0.55;
  const isExcellent = health >= 0.7;
  const isCritical = health < 0.25;

  return (
    <div className="flex flex-col items-center gap-2">
      <motion.svg
        width={size}
        height={size}
        viewBox="0 0 120 120"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Ground sparkle for excellent health */}
        {isExcellent && (
          <>
            <motion.circle cx="40" cy="108" r="1.5" fill="#a6d96a"
              animate={{ opacity: [0, 0.8, 0], scale: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0 }}
            />
            <motion.circle cx="80" cy="106" r="1" fill="#a6d96a"
              animate={{ opacity: [0, 0.6, 0], scale: [0.5, 1, 0.5] }}
              transition={{ duration: 2.5, repeat: Infinity, delay: 0.8 }}
            />
            <motion.circle cx="55" cy="110" r="1" fill="#4caf50"
              animate={{ opacity: [0, 0.7, 0], scale: [0.5, 1, 0.5] }}
              transition={{ duration: 1.8, repeat: Infinity, delay: 1.4 }}
            />
          </>
        )}

        {/* Floating life-energy particles for healthy plants */}
        {isHealthy && (
          <>
            <motion.circle cx="45" cy="40" r="2" fill={leafColor} opacity={0.5}
              animate={{ y: [0, -15, -25], opacity: [0, 0.5, 0], x: [-3, 2, 5] }}
              transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
            />
            <motion.circle cx="70" cy="35" r="1.5" fill={leafColor} opacity={0.4}
              animate={{ y: [0, -12, -20], opacity: [0, 0.4, 0], x: [2, -1, -3] }}
              transition={{ duration: 2.5, repeat: Infinity, delay: 1.2 }}
            />
            <motion.circle cx="58" cy="30" r="1" fill="#a6d96a" opacity={0.3}
              animate={{ y: [0, -18, -28], opacity: [0, 0.5, 0], x: [0, 3, 1] }}
              transition={{ duration: 3.5, repeat: Infinity, delay: 2 }}
            />
          </>
        )}

        {/* Red pulse for critical */}
        {isCritical && (
          <motion.circle
            cx="60" cy="60" r="35"
            fill="none" stroke="#c62828" strokeWidth="1"
            animate={{ r: [30, 40], opacity: [0.3, 0], strokeWidth: [1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
          />
        )}

        {/* Soil */}
        <ellipse cx="60" cy="105" rx="35" ry="8" fill="#8d6e63" opacity={0.3} />

        {/* Stem with sway */}
        <motion.path
          d={`M60 105 Q60 ${70 - droop} 60 ${45 + droop}`}
          stroke={stemColor}
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        />

        {/* Breathing container for leaves */}
        <motion.g
          animate={isHealthy ? { scale: [1, 1.03, 1] } : {}}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "60px 60px" }}
        >
          {/* Left leaf */}
          <motion.ellipse
            cx="45" cy={55 + droop} rx="18" ry="10"
            fill={leafColor}
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: leafScale, rotate: -20 - droop }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: "60px 60px" }}
          />

          {/* Right leaf */}
          <motion.ellipse
            cx="75" cy={50 + droop} rx="18" ry="10"
            fill={leafColor}
            initial={{ scale: 0, rotate: 20 }}
            animate={{ scale: leafScale, rotate: 20 + droop }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: "60px 55px" }}
          />

          {/* Top leaf */}
          <motion.ellipse
            cx="60" cy={35 + droop} rx="12" ry="16"
            fill={leafColor}
            initial={{ scale: 0 }}
            animate={{ scale: leafScale }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          />
        </motion.g>

        {/* Health glow */}
        {health >= 0.6 && (
          <motion.circle
            cx="60" cy="55" r="30"
            fill={leafColor}
            opacity={0}
            animate={{ opacity: [0, 0.1, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        )}
      </motion.svg>

      {showLabel && (
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.4 }}
        >
          <p className="text-xs font-semibold" style={{ color: labelColor }}>{label}</p>
          <p className="text-[10px] text-muted-foreground">NDVI: {ndvi.toFixed(2)}</p>
        </motion.div>
      )}
    </div>
  );
}
