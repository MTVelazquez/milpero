import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

export interface AnalisisSatelital {
  id: string;
  parcela_id: string;
  fecha_captura: string;
  fuente: string | null;
  ndvi_promedio: number | null;
  ndmi_promedio: number | null;
  evi_promedio: number | null;
  savi_promedio: number | null;
  area_saludable_pct: number | null;
  area_estres_pct: number | null;
  imagen_ndvi_url: string | null;
  imagen_ndmi_url: string | null;
  imagen_evi_url: string | null;
  imagen_rgb_url: string | null;
  metadata: any;
  procesado_at: string | null;
  created_at: string | null;
}

export function useAnalisisSatelital(parcelaId: string | undefined) {
  const query = useQuery({
    queryKey: ['analisis-satelital', parcelaId],
    queryFn: async () => {
      if (!parcelaId) return [];

      const { data, error } = await (supabase as any)
        .from('analisis_satelital')
        .select('*')
        .eq('parcela_id', parcelaId)
        .order('fecha_captura', { ascending: false })
        .order('created_at', { ascending: false })
        .limit(100);

      if (error) throw error;
      return (data ?? []) as AnalisisSatelital[];
    },
    enabled: !!parcelaId,
  });

  const analisis = query.data ?? [];
  const ultimo = analisis[0] ?? null;
  const anterior = analisis[1] ?? null;

  return {
    analisis,
    ultimo,
    anterior,
    isLoading: query.isLoading,
  };
}

/** Fetch the latest analysis for each of the given parcela IDs */
export function useAnalisisMultipleParcelas(parcelaIds: string[]) {
  return useQuery({
    queryKey: ['analisis-satelital-multi', parcelaIds],
    queryFn: async () => {
      if (parcelaIds.length === 0) return {};
      const { data, error } = await (supabase as any)
        .from('analisis_satelital')
        .select('*')
        .in('parcela_id', parcelaIds)
        .order('fecha_captura', { ascending: false })
        .order('created_at', { ascending: false })
        .limit(200);

      if (error) throw error;
      const rows = (data ?? []) as AnalisisSatelital[];
      const map: Record<string, AnalisisSatelital> = {};
      for (const r of rows) {
        if (!map[r.parcela_id]) map[r.parcela_id] = r;
      }
      return map;
    },
    enabled: parcelaIds.length > 0,
  });
}
