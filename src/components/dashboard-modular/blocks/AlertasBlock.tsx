import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAlertas } from "@/hooks/useAlertas";
import { useGamificacion } from "@/contexts/GamificacionContext";
import { useMisiones } from "@/hooks/useMisiones";
import { Skeleton } from "@/components/ui/skeleton";
import { AlertTriangle, Bell, Target } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { HealthPlant } from "@/components/gamificacion/HealthPlant";
import { toast } from "@/hooks/use-toast";

export function AlertasBlock() {
  const navigate = useNavigate();
  const { alertasActivas, isLoading, acknowledgeAlerta } = useAlertas();
  const { awardXP } = useGamificacion();
  const { diarias } = useMisiones();
  const alertMission = diarias.find((m) => m.definicion?.condicion?.type === 'resolver_alerta');
  const [xpBurstId, setXpBurstId] = useState<string | null>(null);

  const handleQuickResolve = (alertId: string) => {
    acknowledgeAlerta.mutate(alertId, {
      onSuccess: () => {
        setXpBurstId(alertId);
        setTimeout(() => setXpBurstId(null), 1500);
        awardXP('resolver_alerta');
        toast({ title: "Alerta resuelta", description: "+15 XP. Tu campo te lo agradece!" });
      },
    });
  };

  if (isLoading) {
    return (
      <div className="space-y-2 p-1">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-14 rounded-lg" />
        ))}
      </div>
    );
  }

  if (alertasActivas.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[120px] text-center gap-1">
        <HealthPlant ndvi={0.8} size={60} showLabel={false} />
        <p className="text-xs text-muted-foreground mt-1">
          Tu campo esta en orden. Sin alertas activas.
        </p>
      </div>
    );
  }

  const severityColor: Record<string, string> = {
    alta: "#c62828",
    media: "#e65100",
    baja: "#1565c0",
  };

  return (
    <div className="space-y-2 p-1 h-full overflow-y-auto">
      {alertasActivas.slice(0, 5).map((a) => {
        const color = severityColor[a.severidad] ?? severityColor.media;
        return (
          <div
            key={a.id}
            className="rounded-lg p-3 cursor-pointer transition-all hover:translate-y-[-1px] relative"
            style={{
              border: "1px solid rgba(0,0,0,0.05)",
              borderLeftWidth: 3,
              borderLeftColor: color,
              background: "#fff",
            }}
          >
            <div className="flex items-center gap-2 mb-0.5">
              <AlertTriangle className="h-3 w-3 flex-shrink-0" style={{ color }} />
              <span className="text-xs font-semibold text-[#1a1a1a] truncate flex-1" onClick={() => navigate("/alerts")}>
                {a.titulo}
              </span>
              <button
                onClick={(e) => { e.stopPropagation(); handleQuickResolve(a.id); }}
                className="bg-[#e8f5e9] text-[#2e7d32] text-[9px] font-semibold px-2 py-0.5 rounded-full hover:bg-[#c8e6c9] transition-colors shrink-0"
              >
                +15 XP ✓
              </button>
            </div>
            {a.descripcion && (
              <p className="text-[10px] text-muted-foreground line-clamp-2 ml-5">{a.descripcion}</p>
            )}
            {/* XP burst animation */}
            <AnimatePresence>
              {xpBurstId === a.id && (
                <motion.span
                  className="absolute top-1 right-2 text-sm font-bold text-[#2e7d32]"
                  initial={{ opacity: 1, y: 0 }}
                  animate={{ opacity: 0, y: -20 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                >
                  +15 XP
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        );
      })}
      {alertasActivas.length > 5 && (
        <button
          onClick={() => navigate("/alerts")}
          className="text-xs font-medium text-center w-full py-1"
          style={{ color: "#2e7d32" }}
        >
          Ver todas ({alertasActivas.length}) →
        </button>
      )}
      {/* Mission indicator */}
      {alertMission && (
        <div className="flex items-center gap-1.5 px-2 py-1.5 rounded-lg bg-[#e3f2fd] text-[#1565c0] text-[10px] font-semibold mt-1">
          <Target className="h-3 w-3" />
          Mision: resolver {alertMission.meta} alertas ({alertMission.progreso}/{alertMission.meta})
        </div>
      )}
    </div>
  );
}
