import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import type { DashboardBlock } from "@/components/dashboard-modular/types";
import { BLOCK_TYPES } from "@/components/dashboard-modular/types";

export function useBloquesDashboard(parcelaId?: string | null, vistaId?: string | null) {
  const { user } = useAuth();
  const qc = useQueryClient();
  const qk = ["bloques-dashboard", user?.id, vistaId];

  const query = useQuery({
    queryKey: qk,
    queryFn: async () => {
      let q = (supabase as any)
        .from("bloques_dashboard")
        .select("*")
        .eq("usuario_id", user!.id)
        .order("orden", { ascending: true });

      if (vistaId) {
        q = q.eq("vista_id", vistaId);
      }

      const { data, error } = await q;
      if (error) throw error;
      return data as DashboardBlock[];
    },
    enabled: !!user && !!vistaId,
  });

  const bloques = query.data ?? [];

  const addBloque = useMutation({
    mutationFn: async (bloque: {
      tipo_bloque: string;
      parcela_id?: string | null;
      configuracion?: Record<string, any>;
    }) => {
      const existing = query.data ?? [];
      const maxOrden = existing.reduce((m, b) => Math.max(m, b.orden), -1);
      const def = BLOCK_TYPES[bloque.tipo_bloque];
      const config = {
        width: def?.defaultWidth ?? "full",
        ...bloque.configuracion,
      };

      const row: Record<string, any> = {
        usuario_id: user!.id,
        tipo_bloque: bloque.tipo_bloque,
        parcela_id: bloque.parcela_id ?? null,
        configuracion: config,
        orden: maxOrden + 1,
        visible: true,
        vista_id: vistaId ?? null,
      };

      const { data, error } = await (supabase as any)
        .from("bloques_dashboard")
        .insert(row)
        .select()
        .single();

      if (error) throw error;
      return data as DashboardBlock;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: qk }),
  });

  const insertBloqueAt = useMutation({
    mutationFn: async (params: {
      tipo_bloque: string;
      afterOrden: number;
      parcela_id?: string | null;
      configuracion?: Record<string, any>;
    }) => {
      const { tipo_bloque, afterOrden, parcela_id, configuracion } = params;
      const def = BLOCK_TYPES[tipo_bloque];
      const newOrden = afterOrden + 1;

      const toShift = bloques.filter((b) => b.orden >= newOrden);
      if (toShift.length > 0) {
        await Promise.all(
          toShift.map((b) =>
            (supabase as any)
              .from("bloques_dashboard")
              .update({ orden: b.orden + 1 })
              .eq("id", b.id)
          )
        );
      }

      const config = {
        width: def?.defaultWidth ?? "full",
        ...configuracion,
      };

      const { data, error } = await (supabase as any)
        .from("bloques_dashboard")
        .insert({
          usuario_id: user!.id,
          tipo_bloque,
          parcela_id: parcela_id ?? null,
          configuracion: config,
          orden: newOrden,
          visible: true,
          vista_id: vistaId ?? null,
        })
        .select()
        .single();

      if (error) throw error;
      return data as DashboardBlock;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: qk }),
  });

  const updateBloque = useMutation({
    mutationFn: async ({
      id,
      ...updates
    }: Partial<DashboardBlock> & { id: string }) => {
      const { data, error } = await (supabase as any)
        .from("bloques_dashboard")
        .update(updates)
        .eq("id", id)
        .select()
        .single();
      if (error) throw error;
      return data as DashboardBlock;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: qk }),
  });

  const removeBloque = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await (supabase as any)
        .from("bloques_dashboard")
        .delete()
        .eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: qk }),
  });

  const seedDefaultBloques = useMutation({
    mutationFn: async () => {
      const defaults = [
        { tipo_bloque: "salud_planta", width: "third", orden: 0 },
        { tipo_bloque: "progresion", width: "third", orden: 1 },
        { tipo_bloque: "misiones", width: "third", orden: 2 },
        { tipo_bloque: "mapa_satelital", width: "two_thirds", orden: 3 },
        { tipo_bloque: "weather", width: "third", orden: 4 },
        { tipo_bloque: "narrativa", width: "two_thirds", orden: 5 },
        { tipo_bloque: "alertas", width: "third", orden: 6 },
        { tipo_bloque: "tareas", width: "third", orden: 7 },
        { tipo_bloque: "indices_resumen", width: "third", orden: 8 },
        { tipo_bloque: "grafica_temporal", width: "two_thirds", orden: 9 },
      ];
      const rows = defaults.map((d) => ({
        usuario_id: user!.id,
        tipo_bloque: d.tipo_bloque,
        parcela_id: null,
        configuracion: { width: d.width },
        orden: d.orden,
        visible: true,
        vista_id: vistaId ?? null,
      }));
      const { error } = await (supabase as any)
        .from("bloques_dashboard")
        .insert(rows);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: qk }),
  });

  const reorderBloques = useMutation({
    mutationFn: async (orderedIds: string[]) => {
      const updates = orderedIds.map((id, i) => ({ id, orden: i }));
      await Promise.all(
        updates.map(({ id, orden }) =>
          (supabase as any)
            .from("bloques_dashboard")
            .update({ orden })
            .eq("id", id)
        )
      );
    },
    onSettled: () => qc.invalidateQueries({ queryKey: qk }),
  });

  return {
    bloques,
    isLoading: query.isLoading,
    addBloque,
    insertBloqueAt,
    updateBloque,
    removeBloque,
    seedDefaultBloques,
    reorderBloques,
  };
}
