import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { usePublicView } from '@/contexts/PublicViewContext';

export interface AlertaMetadataZona {
  promedio: number;
  min: number;
  pct_estres: number;
  centro_lat: number;
  centro_lng: number;
}

export interface AlertaMetadata {
  indice?: string;
  valor_promedio?: number;
  zona_afectada?: string;
  zona_valor?: number;
  zona_lat?: number;
  zona_lng?: number;
  zonas_detalle?: Record<string, AlertaMetadataZona>;
}

export interface Alerta {
  id: string;
  parcela_id: string | null;
  sensor_id: string | null;
  tipo: string;
  severidad: string;
  titulo: string;
  descripcion: string | null;
  reconocida: boolean;
  resuelta: boolean;
  veces_detectado: number;
  metadata: AlertaMetadata | null;
  created_at: string;
  zona_lat: number | null;
  zona_lng: number | null;
  zona_radio: number | null;
}

export function useAlertas() {
  const { user } = useAuth();
  const { isPublicView } = usePublicView();
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ['alertas', user?.id ?? 'public'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('alertas')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(100);
      if (error) throw error;
      return (data as any[]).map(row => ({
        ...row,
        resuelta: row.resuelta ?? false,
        veces_detectado: row.veces_detectado ?? 1,
        metadata: row.metadata ? (typeof row.metadata === 'string' ? JSON.parse(row.metadata) : row.metadata) : null,
      })) as Alerta[];
    },
    enabled: !!user || isPublicView,
  });

  const acknowledgeAlerta = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from('alertas')
        .update({ reconocida: true, resuelta: true } as any)
        .eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['alertas', user?.id] });
      window.dispatchEvent(new CustomEvent('sg:xp', { detail: { source: 'resolver_alerta' } }));
    },
  });

  // Derived: only unresolved alerts
  const alertasActivas = (query.data ?? []).filter(a => !a.resuelta);
  const alertasResueltas = (query.data ?? []).filter(a => a.resuelta);

  return {
    alertas: query.data ?? [],
    alertasActivas,
    alertasResueltas,
    isLoading: query.isLoading,
    acknowledgeAlerta,
  };
}
