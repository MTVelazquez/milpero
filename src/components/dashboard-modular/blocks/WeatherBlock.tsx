import { WeatherCard } from "@/components/dashboard/WeatherCard";
import { useParcelas } from "@/hooks/useParcelas";
import { useAnalisisSatelital } from "@/hooks/useAnalisisSatelital";
import { usePlan } from "@/hooks/usePlan";

interface Props {
  parcelaId?: string | null;
}

export function WeatherBlock({ parcelaId }: Props) {
  const { parcelas } = useParcelas();
  const parcela = parcelaId
    ? parcelas.find((p) => p.id === parcelaId)
    : parcelas[0];

  const { ultimo } = useAnalisisSatelital(parcela?.id);
  const planData = usePlan();

  return (
    <WeatherCard
      embedded
      lat={parcela?.centro_lat}
      lng={parcela?.centro_lng}
      ubicacion={parcela?.ubicacion}
      ndvi={ultimo?.ndvi_promedio ?? null}
      ndmi={ultimo?.ndmi_promedio ?? null}
      canAccessNDMI={planData.canAccessNDMI}
    />
  );
}
