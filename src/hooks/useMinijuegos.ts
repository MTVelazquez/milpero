import { useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import type { MiniGameType, MiniGameResult } from '@/types/gamificacion';
import { XP_AMOUNTS, getMiniGameReward } from '@/lib/xpConfig';

/** Map alert metadata to a mini-game type */
export function mapAlertToGame(alerta: { titulo?: string; descripcion?: string; metadata?: any }): MiniGameType {
  const text = `${alerta.titulo ?? ''} ${alerta.descripcion ?? ''} ${JSON.stringify(alerta.metadata ?? {})}`.toLowerCase();
  if (text.includes('riego') || text.includes('ndmi') || text.includes('humedad') || text.includes('agua')) return 'riego';
  if (text.includes('plaga') || text.includes('insecto') || text.includes('enfermedad')) return 'plaga';
  if (text.includes('fertiliz') || text.includes('nutriente') || text.includes('suelo') || text.includes('ph')) return 'fertilizacion';
  return 'diagnostico'; // default for NDVI/health alerts
}

export function useMinijuegos() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const saveResult = useMutation({
    mutationFn: async (params: {
      alerta_id?: string;
      tipo_juego: MiniGameType;
      puntuacion: number;
      xp_ganado: number;
      monedas_ganadas: number;
      tiempo_ms?: number;
    }) => {
      const { data, error } = await (supabase as any)
        .from('minijuego_resultado')
        .insert({
          usuario_id: user!.id,
          ...params,
        })
        .select()
        .single();
      if (error) throw error;
      return data;
    },
  });

  function calculateReward(tipo: MiniGameType, score: number): { xp: number; monedas: number } {
    const sourceKey = `minijuego_${tipo}` as keyof typeof XP_AMOUNTS;
    const baseXP = XP_AMOUNTS[sourceKey] ?? 50;
    return getMiniGameReward(baseXP, score);
  }

  return {
    mapAlertToGame,
    calculateReward,
    saveResult,
  };
}
