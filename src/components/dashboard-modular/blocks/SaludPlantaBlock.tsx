import { HealthPlant } from "@/components/gamificacion/HealthPlant";
import { useParcelas } from "@/hooks/useParcelas";
import { useAnalisisSatelital } from "@/hooks/useAnalisisSatelital";
import { getHealthNarrative } from "@/lib/narrativeEngine";

interface Props {
  parcelaId?: string | null;
}

export function SaludPlantaBlock({ parcelaId }: Props) {
  const { parcelas } = useParcelas();
  const parcela = parcelaId
    ? parcelas.find((p) => p.id === parcelaId)
    : parcelas[0];

  const { ultimo } = useAnalisisSatelital(parcela?.id);
  const ndvi = ultimo?.ndvi_promedio ?? 0.5;
  const parcelaName = parcela?.nombre ?? "Tu parcela";
  const narrative = getHealthNarrative(ndvi, parcelaName);

  return (
    <div className="flex flex-col items-center gap-3 py-2">
      <HealthPlant ndvi={ndvi} size={100} />
      <p className="text-xs text-muted-foreground text-center leading-relaxed px-2">
        {narrative}
      </p>
    </div>
  );
}
