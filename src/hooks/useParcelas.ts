import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { usePublicView } from '@/contexts/PublicViewContext';

export interface Parcela {
  id: string;
  usuario_id: string;
  nombre: string;
  cultivo: string | null;
  area_hectareas: number | null;
  ubicacion: string | null;
  estado: string;
  geojson: any;
  centro_lat: number | null;
  centro_lng: number | null;
  created_at: string;
  updated_at: string;
}

export function useParcelas() {
  const { user } = useAuth();
  const { isPublicView, ownerUserId } = usePublicView();
  const queryClient = useQueryClient();
  const effectiveUserId = user?.id ?? ownerUserId;

  const query = useQuery({
    queryKey: ['parcelas', effectiveUserId],
    queryFn: async () => {
      if (!effectiveUserId) return [];
      let q = supabase
        .from('parcelas')
        .select('*')
        .eq('usuario_id', effectiveUserId)
        .order('created_at', { ascending: false })
        .limit(100);
      const { data, error } = await q;
      if (error) throw error;
      return data as Parcela[];
    },
    enabled: !!user || isPublicView,
  });

  const createParcela = useMutation({
    mutationFn: async (parcela: Omit<Parcela, 'id' | 'usuario_id' | 'created_at' | 'updated_at' | 'estado'>) => {
      if (!user) throw new Error('No user');
      const { data, error } = await supabase
        .from('parcelas')
        .insert({ ...parcela, usuario_id: user.id })
        .select()
        .single();
      if (error) throw error;
      return data as Parcela;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['parcelas', user?.id] });
    },
  });

  const updateParcela = useMutation({
    mutationFn: async ({ id, ...updates }: Partial<Parcela> & { id: string }) => {
      const { data, error } = await supabase
        .from('parcelas')
        .update({ ...updates, updated_at: new Date().toISOString() })
        .eq('id', id)
        .select()
        .single();
      if (error) throw error;
      return data as Parcela;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['parcelas', user?.id] });
    },
  });

  const deleteParcela = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from('parcelas').delete().eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['parcelas', user?.id] });
    },
  });

  return {
    parcelas: query.data ?? [],
    isLoading: query.isLoading,
    createParcela,
    updateParcela,
    deleteParcela,
  };
}
