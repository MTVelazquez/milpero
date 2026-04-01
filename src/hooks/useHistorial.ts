import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';

export interface HistorialEvent {
  id: string;
  usuario_id: string;
  parcela_id: string | null;
  tipo: string;
  titulo: string;
  descripcion: string | null;
  metadata: any;
  created_at: string;
}

export function useHistorial() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ['historial', user?.id],
    queryFn: async () => {
      if (!user) return [];
      const { data, error } = await supabase
        .from('historial')
        .select('*')
        .eq('usuario_id', user.id)
        .order('created_at', { ascending: false })
        .limit(100);
      if (error) throw error;
      return data as HistorialEvent[];
    },
    enabled: !!user,
  });

  const addEvent = useMutation({
    mutationFn: async (event: Omit<HistorialEvent, 'id' | 'created_at'>) => {
      const { data, error } = await supabase
        .from('historial')
        .insert(event)
        .select()
        .single();
      if (error) throw error;
      return data as HistorialEvent;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['historial', user?.id] });
    },
  });

  return {
    events: query.data ?? [],
    isLoading: query.isLoading,
    addEvent,
  };
}
