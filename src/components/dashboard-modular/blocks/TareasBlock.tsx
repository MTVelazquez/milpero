import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTareas } from "@/hooks/useTareas";
import { useMisiones } from "@/hooks/useMisiones";
import { Skeleton } from "@/components/ui/skeleton";
import { CheckSquare, Circle, CheckCircle2, Target } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "@/hooks/use-toast";

export function TareasBlock() {
  const navigate = useNavigate();
  const { tareas, isLoading, updateTarea } = useTareas();
  const { diarias } = useMisiones();
  const taskMission = diarias.find((m) => m.definicion?.condicion?.type === 'completar_tarea');
  const [xpBurstId, setXpBurstId] = useState<string | null>(null);

  if (isLoading) {
    return (
      <div className="space-y-2 p-1">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-10 rounded-lg" />
        ))}
      </div>
    );
  }

  const sorted = [...tareas].sort((a, b) => {
    const order: Record<string, number> = { en_progreso: 0, pendiente: 1, completado: 2 };
    return (order[a.estado] ?? 1) - (order[b.estado] ?? 1);
  });

  if (sorted.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[120px] text-center gap-2">
        <CheckCircle2 className="h-8 w-8 text-[#4caf50]/30" />
        <p className="text-xs text-muted-foreground">
          Sin tareas. Crea una para ganar +20 XP.
        </p>
      </div>
    );
  }

  const priorityColor: Record<string, string> = {
    alta: "#c62828",
    media: "#e65100",
    baja: "#1565c0",
  };

  return (
    <div className="space-y-1.5 p-1 h-full overflow-y-auto">
      {sorted.slice(0, 8).map((t) => {
        const isDone = t.estado === "completado";
        return (
          <div
            key={t.id}
            className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 cursor-pointer transition-colors hover:bg-[#f8faf5] relative"
            onClick={() => navigate("/tasks")}
          >
            <button
              onClick={(e) => {
                e.stopPropagation();
                if (isDone) {
                  updateTarea.mutate({ id: t.id, estado: "pendiente", completado_at: null });
                } else {
                  updateTarea.mutate({ id: t.id, estado: "completado", completado_at: new Date().toISOString() });
                  setXpBurstId(t.id);
                  setTimeout(() => setXpBurstId(null), 1500);
                  toast({ title: "+20 XP", description: "Tarea completada!" });
                }
              }}
              className="flex-shrink-0"
            >
              {isDone ? (
                <CheckCircle2 className="h-4 w-4" style={{ color: "#4caf50" }} />
              ) : t.estado === "en_progreso" ? (
                <CheckCircle2 className="h-4 w-4" style={{ color: "#2e7d32" }} />
              ) : (
                <Circle className="h-4 w-4 text-muted-foreground/40" />
              )}
            </button>
            <span
              className="text-sm flex-1 truncate transition-all"
              style={{
                color: isDone ? "#9e9e9e" : "#1a1a1a",
                textDecoration: isDone ? "line-through" : "none",
              }}
            >
              {t.titulo}
            </span>
            {!isDone ? (
              <span className="bg-[#e8f5e9] text-[#2e7d32] text-[9px] font-semibold px-1.5 py-0.5 rounded-full">
                +20 XP
              </span>
            ) : (
              <span className="text-[9px] font-semibold text-muted-foreground/40 px-1.5 py-0.5">
                ✓ 20 XP
              </span>
            )}
            {/* Float-up XP animation */}
            <AnimatePresence>
              {xpBurstId === t.id && (
                <motion.span
                  className="absolute top-0 right-3 text-xs font-bold text-[#2e7d32]"
                  initial={{ opacity: 1, y: 0 }}
                  animate={{ opacity: 0, y: -18 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                >
                  +20 XP
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        );
      })}
      {sorted.length > 8 && (
        <button
          onClick={() => navigate("/tasks")}
          className="text-xs font-medium text-center w-full py-1"
          style={{ color: "#2e7d32" }}
        >
          Ver todas ({sorted.length}) →
        </button>
      )}
      {/* Mission indicator */}
      {taskMission && (
        <div className="flex items-center gap-1.5 px-2 py-1.5 rounded-lg bg-[#e3f2fd] text-[#1565c0] text-[10px] font-semibold mt-1">
          <Target className="h-3 w-3" />
          Mision: completar {taskMission.meta} tareas ({taskMission.progreso}/{taskMission.meta})
        </div>
      )}
    </div>
  );
}
