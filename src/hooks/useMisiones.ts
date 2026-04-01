import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import type { MisionDefinicion, MisionUsuario, MisionActiva } from '@/types/gamificacion';

export function useMisiones() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  // Fetch all mission definitions
  const definiciones = useQuery({
    queryKey: ['misiones-definicion'],
    queryFn: async () => {
      const { data, error } = await (supabase as any)
        .from('misiones_definicion')
        .select('*')
        .order('orden', { ascending: true })
        .limit(200);
      if (error) throw error;
      return data as MisionDefinicion[];
    },
  });

  // Fetch user's active missions
  const misionesUsuario = useQuery({
    queryKey: ['misiones-usuario', user?.id],
    queryFn: async () => {
      const { data, error } = await (supabase as any)
        .from('misiones_usuario')
        .select('*')
        .eq('usuario_id', user!.id)
        .in('estado', ['activa'])
        .order('created_at', { ascending: false })
        .limit(100);
      if (error) throw error;
      return data as MisionUsuario[];
    },
    enabled: !!user,
  });

  // Merge missions with definitions
  const misionesActivas: MisionActiva[] = (misionesUsuario.data ?? [])
    .map((mu) => {
      const def = (definiciones.data ?? []).find((d) => d.id === mu.mision_id);
      if (!def) return null;
      return { ...mu, definicion: def };
    })
    .filter(Boolean) as MisionActiva[];

  const diarias = misionesActivas.filter((m) => m.definicion.tipo === 'diaria');
  const semanales = misionesActivas.filter((m) => m.definicion.tipo === 'semanal');

  const completarMision = useMutation({
    mutationFn: async (misionUsuarioId: string) => {
      const { data, error } = await (supabase as any)
        .from('misiones_usuario')
        .update({ estado: 'completada', progreso: 1 })
        .eq('id', misionUsuarioId)
        .select()
        .single();
      if (error) throw error;
      return data as MisionUsuario;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['misiones-usuario', user?.id] });
    },
  });

  const updateProgreso = useMutation({
    mutationFn: async ({ id, progreso }: { id: string; progreso: number }) => {
      const { data, error } = await (supabase as any)
        .from('misiones_usuario')
        .update({ progreso })
        .eq('id', id)
        .select()
        .single();
      if (error) throw error;
      return data as MisionUsuario;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['misiones-usuario', user?.id] });
    },
  });

  const assignMissions = useMutation({
    mutationFn: async () => {
      const { data, error } = await supabase.functions.invoke('assign-daily-missions', {
        body: { usuario_id: user!.id },
      });
      if (error) throw error;

      // Insert the assigned missions into the DB
      const allMissions = [
        ...(data?.assigned?.daily ?? []),
        ...(data?.assigned?.weekly ?? []),
      ];

      if (allMissions.length > 0) {
        const { error: insertError } = await (supabase as any)
          .from('misiones_usuario')
          .insert(allMissions);
        if (insertError) throw insertError;
      }

      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['misiones-usuario', user?.id] });
    },
  });

  return {
    misiones: misionesActivas,
    diarias,
    semanales,
    isLoading: definiciones.isLoading || misionesUsuario.isLoading,
    completarMision,
    updateProgreso,
    assignMissions,
  };
}
