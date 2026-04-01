import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";

export interface ReporteSeccion {
  id: string;
  vista_id: string;
  tipo: string;
  contenido: Record<string, any>;
  orden: number;
  created_at: string;
}

// ── Authenticated hooks ──────────────────────────────────────

export function useReporteSecciones(vistaId: string | undefined) {
  const { user } = useAuth();
  const qk = ["reporte-secciones", vistaId];

  return useQuery({
    queryKey: qk,
    queryFn: async () => {
      const { data, error } = await (supabase as any)
        .from("reporte_secciones")
        .select("*")
        .eq("vista_id", vistaId)
        .order("orden", { ascending: true });
      if (error) throw error;
      return data as ReporteSeccion[];
    },
    enabled: !!user && !!vistaId,
  });
}

export function useAgregarSeccion(vistaId: string | undefined) {
  const qc = useQueryClient();
  const qk = ["reporte-secciones", vistaId];

  return useMutation({
    mutationFn: async (params: {
      tipo: string;
      contenido?: Record<string, any>;
      afterOrden?: number;
    }) => {
      // Get current max orden
      const { data: existing } = await (supabase as any)
        .from("reporte_secciones")
        .select("orden")
        .eq("vista_id", vistaId)
        .order("orden", { ascending: false })
        .limit(1);

      const maxOrden = existing?.[0]?.orden ?? -1;
      const newOrden = params.afterOrden != null ? params.afterOrden + 1 : maxOrden + 1;

      // If inserting in the middle, shift existing sections
      if (params.afterOrden != null) {
        const { data: toShift } = await (supabase as any)
          .from("reporte_secciones")
          .select("id, orden")
          .eq("vista_id", vistaId)
          .gte("orden", newOrden);

        if (toShift && toShift.length > 0) {
          await Promise.all(
            toShift.map((s: any) =>
              (supabase as any)
                .from("reporte_secciones")
                .update({ orden: s.orden + 1 })
                .eq("id", s.id)
            )
          );
        }
      }

      const { data, error } = await (supabase as any)
        .from("reporte_secciones")
        .insert({
          vista_id: vistaId,
          tipo: params.tipo,
          contenido: params.contenido ?? {},
          orden: newOrden,
        })
        .select()
        .single();
      if (error) throw error;
      return data as ReporteSeccion;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: qk }),
  });
}

export function useActualizarSeccion(vistaId: string | undefined) {
  const qc = useQueryClient();
  const qk = ["reporte-secciones", vistaId];

  return useMutation({
    mutationFn: async ({
      id,
      ...updates
    }: Partial<ReporteSeccion> & { id: string }) => {
      const { data, error } = await (supabase as any)
        .from("reporte_secciones")
        .update(updates)
        .eq("id", id)
        .select()
        .single();
      if (error) throw error;
      return data as ReporteSeccion;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: qk }),
  });
}

export function useEliminarSeccion(vistaId: string | undefined) {
  const qc = useQueryClient();
  const qk = ["reporte-secciones", vistaId];

  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await (supabase as any)
        .from("reporte_secciones")
        .delete()
        .eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: qk }),
  });
}

export function useReordenarSecciones(vistaId: string | undefined) {
  const qc = useQueryClient();
  const qk = ["reporte-secciones", vistaId];

  return useMutation({
    mutationFn: async (orderedIds: string[]) => {
      await Promise.all(
        orderedIds.map((id, i) =>
          (supabase as any)
            .from("reporte_secciones")
            .update({ orden: i })
            .eq("id", id)
        )
      );
    },
    onSettled: () => qc.invalidateQueries({ queryKey: qk }),
  });
}

// ── Public (no auth) hook ────────────────────────────────────

export function useSeccionesCompartidas(vistaId: string | undefined) {
  return useQuery({
    queryKey: ["secciones-compartidas", vistaId],
    queryFn: async () => {
      const { data, error } = await (supabase as any)
        .from("reporte_secciones")
        .select("*")
        .eq("vista_id", vistaId)
        .order("orden", { ascending: true });
      if (error) throw error;
      return data as ReporteSeccion[];
    },
    enabled: !!vistaId,
  });
}
