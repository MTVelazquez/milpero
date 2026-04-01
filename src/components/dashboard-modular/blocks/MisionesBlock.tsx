import { MissionPanel } from "@/components/gamificacion/MissionPanel";
import { useMisiones } from "@/hooks/useMisiones";

export function MisionesBlock() {
  const { diarias, semanales, completarMision } = useMisiones();

  return (
    <MissionPanel
      diarias={diarias}
      semanales={semanales}
      onCompleteMision={(id) => completarMision.mutate(id)}
    />
  );
}
