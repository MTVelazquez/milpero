import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { usePublicView } from '@/contexts/PublicViewContext';

export interface Tarea {
  id: string;
  parcela_id: string | null;
  titulo: string;
  descripcion: string | null;
  estado: string;
  prioridad: string;
  asignado_a: string | null;
  costo_estimado: number | null;
  duracion_estimada: string | null;
  materiales: string[] | null;
  created_at: string;
  completado_at: string | null;
}

export function useTareas() {
  const { user } = useAuth();
  const { isPublicView } = usePublicView();
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ['tareas', user?.id ?? 'public'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('tareas')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(100);
      if (error) throw error;
      return data as Tarea[];
    },
    enabled: !!user || isPublicView,
  });

  const createTarea = useMutation({
    mutationFn: async (tarea: Omit<Tarea, 'id' | 'created_at' | 'completado_at'>) => {
      const { data, error } = await supabase
        .from('tareas')
        .insert(tarea)
        .select()
        .single();
      if (error) throw error;
      return data as Tarea;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tareas', user?.id] });
    },
  });

  const updateTarea = useMutation({
    mutationFn: async ({ id, ...updates }: Partial<Tarea> & { id: string }) => {
      const { data, error } = await supabase
        .from('tareas')
        .update(updates)
        .eq('id', id)
        .select()
        .single();
      if (error) throw error;
      return data as Tarea;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['tareas', user?.id] });
      if (data && (data as any).estado === 'completada') {
        window.dispatchEvent(new CustomEvent('sg:xp', { detail: { source: 'completar_tarea' } }));
      }
    },
  });

  return {
    tareas: query.data ?? [],
    isLoading: query.isLoading,
    createTarea,
    updateTarea,
  };
}
