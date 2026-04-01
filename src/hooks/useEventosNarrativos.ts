import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import type { EventoNarrativo } from '@/types/gamificacion';

export function useEventosNarrativos() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ['eventos-narrativos', user?.id],
    queryFn: async () => {
      const { data, error } = await (supabase as any)
        .from('eventos_narrativos')
        .select('*')
        .eq('usuario_id', user!.id)
        .order('created_at', { ascending: false })
        .limit(50);
      if (error) throw error;
      return data as EventoNarrativo[];
    },
    enabled: !!user,
  });

  const crearEvento = useMutation({
    mutationFn: async (evento: Omit<EventoNarrativo, 'id' | 'created_at' | 'leido'>) => {
      const { data, error } = await (supabase as any)
        .from('eventos_narrativos')
        .insert({ ...evento, leido: false })
        .select()
        .single();
      if (error) throw error;
      return data as EventoNarrativo;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['eventos-narrativos', user?.id] });
    },
  });

  const marcarLeido = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await (supabase as any)
        .from('eventos_narrativos')
        .update({ leido: true })
        .eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['eventos-narrativos', user?.id] });
    },
  });

  const marcarTodosLeidos = useMutation({
    mutationFn: async () => {
      const { error } = await (supabase as any)
        .from('eventos_narrativos')
        .update({ leido: true })
        .eq('usuario_id', user!.id)
        .eq('leido', false);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['eventos-narrativos', user?.id] });
    },
  });

  const noLeidos = (query.data ?? []).filter((e) => !e.leido).length;

  return {
    eventos: query.data ?? [],
    noLeidos,
    isLoading: query.isLoading,
    crearEvento,
    marcarLeido,
    marcarTodosLeidos,
  };
}
