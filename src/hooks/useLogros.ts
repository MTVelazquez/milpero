import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import type { LogroDefinicion, LogroUsuario, LogroCompleto } from '@/types/gamificacion';

export function useLogros() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  // Fetch all achievement definitions
  const definiciones = useQuery({
    queryKey: ['logros-definicion'],
    queryFn: async () => {
      const { data, error } = await (supabase as any)
        .from('logros_definicion')
        .select('*')
        .order('orden', { ascending: true })
        .limit(200);
      if (error) throw error;
      return data as LogroDefinicion[];
    },
  });

  // Fetch user's unlocked achievements
  const desbloqueados = useQuery({
    queryKey: ['logros-usuario', user?.id],
    queryFn: async () => {
      const { data, error } = await (supabase as any)
        .from('logros_usuario')
        .select('*')
        .eq('usuario_id', user!.id)
        .limit(200);
      if (error) throw error;
      return data as LogroUsuario[];
    },
    enabled: !!user,
  });

  // Merge: all definitions + user unlock status
  const logrosCompletos: LogroCompleto[] = (definiciones.data ?? []).map((def) => {
    const unlocked = (desbloqueados.data ?? []).find((u) => u.logro_id === def.id);
    return {
      ...def,
      desbloqueado: !!unlocked,
      desbloqueado_at: unlocked?.desbloqueado_at ?? null,
    };
  });

  const unlockLogro = useMutation({
    mutationFn: async (logroId: string) => {
      const { data, error } = await (supabase as any)
        .from('logros_usuario')
        .insert({
          usuario_id: user!.id,
          logro_id: logroId,
        })
        .select()
        .single();
      if (error) {
        // Ignore unique constraint violation (already unlocked)
        if (error.code === '23505') return null;
        throw error;
      }
      return data as LogroUsuario;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['logros-usuario', user?.id] });
    },
  });

  return {
    logros: logrosCompletos,
    desbloqueados: desbloqueados.data ?? [],
    isLoading: definiciones.isLoading || desbloqueados.isLoading,
    unlockLogro,
  };
}
