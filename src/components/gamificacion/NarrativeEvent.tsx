import { motion } from "framer-motion";
import { AlertTriangle, CheckCircle2, Info, Zap } from "lucide-react";

interface NarrativeEventProps {
  tipo: string;
  titulo: string;
  narrativa: string;
  severidad: string;
  leido: boolean;
  createdAt: string;
  onClick?: () => void;
}

const SEVERITY_CONFIG: Record<string, { icon: any; color: string; bg: string }> = {
  info: { icon: Info, color: "#1976d2", bg: "#e3f2fd" },
  success: { icon: CheckCircle2, color: "#2e7d32", bg: "#e8f5e9" },
  warning: { icon: AlertTriangle, color: "#f57f17", bg: "#fff8e1" },
  critical: { icon: Zap, color: "#c62828", bg: "#ffebee" },
};

export function NarrativeEvent({ tipo, titulo, narrativa, severidad, leido, createdAt, onClick }: NarrativeEventProps) {
  const config = SEVERITY_CONFIG[severidad] ?? SEVERITY_CONFIG.info;
  const Icon = config.icon;
  const timeAgo = getTimeAgo(createdAt);

  return (
    <motion.div
      className="flex gap-3 p-3 rounded-xl cursor-pointer transition-colors hover:bg-gray-50 relative"
      style={{
        opacity: leido ? 0.6 : 1,
        borderLeft: `3px solid ${config.color}`,
        background: leido ? "transparent" : config.bg + "40",
      }}
      onClick={onClick}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: leido ? 0.6 : 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Unread border pulse */}
      {!leido && (
        <motion.div
          className="absolute inset-0 rounded-xl pointer-events-none"
          style={{ border: `1px solid ${config.color}20` }}
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      )}

      <div
        className="h-7 w-7 rounded-full flex items-center justify-center shrink-0 mt-0.5"
        style={{ background: config.bg }}
      >
        <Icon className="h-3.5 w-3.5" style={{ color: config.color }} strokeWidth={2} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          {/* Nuevo dot badge */}
          {!leido && (
            <span className="h-1.5 w-1.5 rounded-full shrink-0" style={{ background: config.color }} />
          )}
          <p className="text-xs font-semibold text-foreground truncate">{titulo}</p>
          <span className="text-[10px] text-muted-foreground shrink-0" title={new Date(createdAt).toLocaleString("es-MX")}>
            {timeAgo}
          </span>
        </div>
        <p className="text-xs text-muted-foreground leading-relaxed">{narrativa}</p>
      </div>
    </motion.div>
  );
}

function getTimeAgo(dateStr: string): string {
  const now = Date.now();
  const date = new Date(dateStr).getTime();
  const diff = now - date;
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "ahora";
  if (mins < 60) return `hace ${mins}m`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `hace ${hours}h`;
  const days = Math.floor(hours / 24);
  return `hace ${days}d`;
}
