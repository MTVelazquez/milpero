import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import type { EntradaClasificacion } from '@/types/gamificacion';

export function useTablaClasificacion(periodo: 'semanal' | 'mensual' | 'all_time' = 'semanal') {
  const query = useQuery({
    queryKey: ['tabla-clasificacion', periodo],
    queryFn: async () => {
      const { data, error } = await (supabase as any)
        .from('tabla_clasificacion')
        .select('*')
        .eq('periodo', periodo)
        .order('xp_total', { ascending: false })
        .limit(10);
      if (error) throw error;
      return data as EntradaClasificacion[];
    },
  });

  return {
    ranking: query.data ?? [],
    isLoading: query.isLoading,
  };
}
