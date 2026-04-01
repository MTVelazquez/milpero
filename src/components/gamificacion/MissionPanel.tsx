import { MissionCard } from "./MissionCard";
import type { MisionActiva } from "@/types/gamificacion";

interface MissionPanelProps {
  diarias: MisionActiva[];
  semanales: MisionActiva[];
  onCompleteMision?: (id: string) => void;
}

export function MissionPanel({ diarias, semanales, onCompleteMision }: MissionPanelProps) {
  return (
    <div className="space-y-4">
      {/* Daily missions */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
          Misiones del dia
        </p>
        <div className="space-y-2">
          {diarias.length > 0 ? (
            diarias.map((m) => (
              <MissionCard
                key={m.id}
                mision={m}
                onComplete={() => onCompleteMision?.(m.id)}
              />
            ))
          ) : (
            <p className="text-xs text-muted-foreground italic py-2">
              Sin misiones diarias asignadas
            </p>
          )}
        </div>
      </div>

      {/* Weekly missions */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
          Misiones semanales
        </p>
        <div className="space-y-2">
          {semanales.length > 0 ? (
            semanales.map((m) => (
              <MissionCard
                key={m.id}
                mision={m}
                onComplete={() => onCompleteMision?.(m.id)}
              />
            ))
          ) : (
            <p className="text-xs text-muted-foreground italic py-2">
              Sin misiones semanales asignadas
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
