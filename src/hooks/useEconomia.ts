import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import type { EconomiaUsuario } from '@/types/gamificacion';

export function useEconomia() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const qk = ['economia', user?.id];

  const query = useQuery({
    queryKey: qk,
    queryFn: async () => {
      const { data, error } = await (supabase as any)
        .from('economia_usuario')
        .select('*')
        .eq('usuario_id', user!.id)
        .maybeSingle();
      if (error) throw error;
      return data as EconomiaUsuario | null;
    },
    enabled: !!user,
  });

  const initEconomia = useMutation({
    mutationFn: async () => {
      const { data, error } = await (supabase as any)
        .from('economia_usuario')
        .upsert({
          usuario_id: user!.id,
          corazones: 5,
          corazones_max: 5,
          monedas: 0,
          escudo_activo: false,
          planta_skin: 'default',
          planta_accesorios: [],
          tema_activo: 'default',
        }, { onConflict: 'usuario_id' })
        .select()
        .single();
      if (error) throw error;
      return data as EconomiaUsuario;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: qk }),
  });

  const updateEconomia = useMutation({
    mutationFn: async (updates: Partial<EconomiaUsuario>) => {
      const { data, error } = await (supabase as any)
        .from('economia_usuario')
        .update({ ...updates, updated_at: new Date().toISOString() })
        .eq('usuario_id', user!.id)
        .select()
        .single();
      if (error) throw error;
      return data as EconomiaUsuario;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: qk }),
  });

  const spendCorazones = useMutation({
    mutationFn: async (amount: number) => {
      const current = query.data;
      if (!current) return null;
      if (current.escudo_activo && current.escudo_expira && new Date(current.escudo_expira) > new Date()) {
        return current; // Shield active, no heart loss
      }
      const newHearts = Math.max(0, current.corazones - amount);
      return updateEconomia.mutateAsync({ corazones: newHearts });
    },
  });

  const gainCorazones = useMutation({
    mutationFn: async (amount: number) => {
      const current = query.data;
      if (!current) return null;
      const newHearts = Math.min(current.corazones_max, current.corazones + amount);
      return updateEconomia.mutateAsync({ corazones: newHearts });
    },
  });

  const gainMonedas = useMutation({
    mutationFn: async (amount: number) => {
      const current = query.data;
      if (!current) return null;
      return updateEconomia.mutateAsync({ monedas: (current.monedas || 0) + amount });
    },
  });

  const spendMonedas = useMutation({
    mutationFn: async (amount: number) => {
      const current = query.data;
      if (!current || current.monedas < amount) return null;
      return updateEconomia.mutateAsync({ monedas: current.monedas - amount });
    },
  });

  const activateEscudo = useMutation({
    mutationFn: async (hours: number) => {
      const expira = new Date(Date.now() + hours * 60 * 60 * 1000).toISOString();
      return updateEconomia.mutateAsync({ escudo_activo: true, escudo_expira: expira });
    },
  });

  const markRuletaUsed = useMutation({
    mutationFn: async () => {
      const today = new Date().toISOString().split('T')[0];
      return updateEconomia.mutateAsync({ ultima_ruleta: today } as any);
    },
  });

  const economia = query.data;
  const canSpin = economia ? economia.ultima_ruleta !== new Date().toISOString().split('T')[0] : false;

  return {
    economia,
    isLoading: query.isLoading,
    canSpin,
    initEconomia,
    updateEconomia,
    spendCorazones,
    gainCorazones,
    gainMonedas,
    spendMonedas,
    activateEscudo,
    markRuletaUsed,
  };
}
