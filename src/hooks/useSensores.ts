import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';

export interface Sensor {
  id: string;
  parcela_id: string;
  nombre: string;
  tipo: string | null;
  estado: string | null;
  bateria: number | null;
  zona: string | null;
  ultimo_dato: any;
  created_at: string | null;
}

export function useSensores(parcelaId?: string) {
  const { user } = useAuth();
  
  return useQuery({
    queryKey: ['sensores', parcelaId ?? 'all'],
    queryFn: async () => {
      let q = supabase.from('sensores').select('*');
      if (parcelaId) q = q.eq('parcela_id', parcelaId);
      const { data, error } = await q.order('created_at', { ascending: false }).limit(100);
      if (error) throw error;
      return data as Sensor[];
    },
    enabled: !!user,
  });
}
