import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import type { ProgresionUsuario, XPSource } from '@/types/gamificacion';
import { getNivelForXP, XP_AMOUNTS, checkLevelUp } from '@/lib/xpConfig';

export function useProgresion() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ['progresion', user?.id],
    queryFn: async () => {
      const { data, error } = await (supabase as any)
        .from('progresion_usuario')
        .select('*')
        .eq('usuario_id', user!.id)
        .maybeSingle();
      if (error) throw error;
      return data as ProgresionUsuario | null;
    },
    enabled: !!user,
  });

  const initProgresion = useMutation({
    mutationFn: async () => {
      const { data, error } = await (supabase as any)
        .from('progresion_usuario')
        .upsert({
          usuario_id: user!.id,
          xp_total: 0,
          nivel: 1,
          nivel_nombre: 'Novato',
          racha_dias: 0,
          racha_max: 0,
          ultimo_login: new Date().toISOString().split('T')[0],
        }, { onConflict: 'usuario_id' })
        .select()
        .single();
      if (error) throw error;
      return data as ProgresionUsuario;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['progresion', user?.id] });
    },
  });

  const awardXP = useMutation({
    mutationFn: async ({ source, amount }: { source: XPSource; amount?: number }) => {
      const xpToAdd = amount ?? XP_AMOUNTS[source] ?? 0;
      if (xpToAdd === 0) return null;

      const current = query.data;
      const oldXP = current?.xp_total ?? 0;
      const newXP = oldXP + xpToAdd;
      const nivelInfo = getNivelForXP(newXP);
      const leveledUp = checkLevelUp(oldXP, newXP);

      const { data, error } = await (supabase as any)
        .from('progresion_usuario')
        .upsert({
          usuario_id: user!.id,
          xp_total: newXP,
          nivel: nivelInfo.nivel,
          nivel_nombre: nivelInfo.nombre,
          ultima_actividad: new Date().toISOString(),
        }, { onConflict: 'usuario_id' })
        .select()
        .single();
      if (error) throw error;

      return { progresion: data as ProgresionUsuario, xpGained: xpToAdd, leveledUp };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['progresion', user?.id] });
    },
  });

  const updateStreak = useMutation({
    mutationFn: async () => {
      const current = query.data;
      const today = new Date().toISOString().split('T')[0];
      const lastLogin = current?.ultimo_login;

      let newRacha = 1;
      if (lastLogin) {
        const last = new Date(lastLogin);
        const todayDate = new Date(today);
        const diffDays = Math.floor((todayDate.getTime() - last.getTime()) / (1000 * 60 * 60 * 24));

        if (diffDays === 0) return current; // Already logged in today
        if (diffDays === 1) newRacha = (current?.racha_dias ?? 0) + 1;
        // else newRacha = 1 (streak broken)
      }

      const newMax = Math.max(newRacha, current?.racha_max ?? 0);

      const { data, error } = await (supabase as any)
        .from('progresion_usuario')
        .upsert({
          usuario_id: user!.id,
          racha_dias: newRacha,
          racha_max: newMax,
          ultimo_login: today,
          ultima_actividad: new Date().toISOString(),
        }, { onConflict: 'usuario_id' })
        .select()
        .single();
      if (error) throw error;
      return data as ProgresionUsuario;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['progresion', user?.id] });
    },
  });

  return {
    progresion: query.data ?? null,
    isLoading: query.isLoading,
    initProgresion,
    awardXP,
    updateStreak,
  };
}
