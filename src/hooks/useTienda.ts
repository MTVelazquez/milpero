import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import type { TiendaItem } from '@/types/gamificacion';

export function useTienda() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const items = useQuery({
    queryKey: ['tienda-items'],
    queryFn: async () => {
      const { data, error } = await (supabase as any)
        .from('tienda_items')
        .select('*')
        .order('orden', { ascending: true })
        .limit(200);
      if (error) throw error;
      return data as TiendaItem[];
    },
  });

  const compras = useQuery({
    queryKey: ['compras-usuario', user?.id],
    queryFn: async () => {
      const { data, error } = await (supabase as any)
        .from('compras_usuario')
        .select('*')
        .eq('usuario_id', user!.id)
        .limit(200);
      if (error) throw error;
      return data as { id: string; item_id: string; created_at: string }[];
    },
    enabled: !!user,
  });

  const comprar = useMutation({
    mutationFn: async (itemId: string) => {
      const { data, error } = await (supabase as any)
        .from('compras_usuario')
        .insert({ usuario_id: user!.id, item_id: itemId })
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['compras-usuario', user?.id] });
    },
  });

  const compradosIds = new Set((compras.data ?? []).map((c) => c.item_id));
  const allItems = items.data ?? [];
  const itemsDisponibles = allItems.filter((i) => !compradosIds.has(i.id));
  const itemsComprados = allItems.filter((i) => compradosIds.has(i.id));

  return {
    items: allItems,
    itemsDisponibles,
    itemsComprados,
    compradosIds,
    isLoading: items.isLoading || compras.isLoading,
    comprar,
  };
}
