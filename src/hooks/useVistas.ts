import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";

export interface Vista {
  id: string;
  usuario_id: string;
  titulo: string;
  emoji: string;
  slug: string;
  share_token: string;
  is_shared: boolean;
  tipo: string;
  orden: number;
  created_at: string;
}

export function useVistas() {
  const { user } = useAuth();
  const qc = useQueryClient();
  const qk = ["vistas", user?.id];

  const query = useQuery({
    queryKey: qk,
    queryFn: async () => {
      const { data, error } = await (supabase as any)
        .from("vistas")
        .select("*")
        .eq("usuario_id", user!.id)
        .order("orden", { ascending: true });
      if (error) throw error;
      return data as Vista[];
    },
    enabled: !!user,
  });

  const createVista = useMutation({
    mutationFn: async (params: { titulo: string; emoji?: string; tipo?: string }) => {
      const existing = query.data ?? [];
      const maxOrden = existing.reduce((m, v) => Math.max(m, v.orden), -1);

      const { data, error } = await (supabase as any)
        .from("vistas")
        .insert({
          usuario_id: user!.id,
          titulo: params.titulo,
          emoji: params.emoji ?? (params.tipo === "memoria" ? "🌿" : params.tipo === "reporte" ? "📄" : "📊"),
          slug: "temp", // trigger will generate it
          tipo: params.tipo ?? "dashboard",
          orden: maxOrden + 1,
        })
        .select()
        .single();
      if (error) throw error;
      return data as Vista;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: qk }),
  });

  const updateVista = useMutation({
    mutationFn: async ({
      id,
      ...updates
    }: Partial<Vista> & { id: string }) => {
      const { data, error } = await (supabase as any)
        .from("vistas")
        .update(updates)
        .eq("id", id)
        .select()
        .single();
      if (error) throw error;
      return data as Vista;
    },
    onSuccess: (data) => {
      qc.invalidateQueries({ queryKey: qk });
      if (data && (data as any).is_shared) {
        window.dispatchEvent(new CustomEvent('sg:xp', { detail: { source: 'compartir_vista' } }));
      }
    },
  });

  const deleteVista = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await (supabase as any)
        .from("vistas")
        .delete()
        .eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: qk }),
  });

  const duplicateVista = useMutation({
    mutationFn: async (vistaId: string) => {
      const source = (query.data ?? []).find((v) => v.id === vistaId);
      if (!source) throw new Error("Vista not found");

      // Create new vista
      const existing = query.data ?? [];
      const maxOrden = existing.reduce((m, v) => Math.max(m, v.orden), -1);

      const { data: newVista, error: vErr } = await (supabase as any)
        .from("vistas")
        .insert({
          usuario_id: user!.id,
          titulo: `${source.titulo} (copia)`,
          emoji: source.emoji,
          slug: "temp",
          orden: maxOrden + 1,
        })
        .select()
        .single();
      if (vErr) throw vErr;

      // Copy blocks
      const { data: blocks, error: bErr } = await (supabase as any)
        .from("bloques_dashboard")
        .select("*")
        .eq("vista_id", vistaId);
      if (bErr) throw bErr;

      if (blocks && blocks.length > 0) {
        const copies = blocks.map((b: any) => ({
          usuario_id: user!.id,
          tipo_bloque: b.tipo_bloque,
          parcela_id: b.parcela_id,
          configuracion: b.configuracion,
          orden: b.orden,
          visible: b.visible,
          vista_id: newVista.id,
        }));
        const { error: iErr } = await (supabase as any)
          .from("bloques_dashboard")
          .insert(copies);
        if (iErr) throw iErr;
      }

      return newVista as Vista;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: qk });
      qc.invalidateQueries({ queryKey: ["bloques-dashboard"] });
    },
  });

  const reorderVistas = useMutation({
    mutationFn: async (orderedIds: string[]) => {
      await Promise.all(
        orderedIds.map((id, i) =>
          (supabase as any)
            .from("vistas")
            .update({ orden: i })
            .eq("id", id)
        )
      );
    },
    onSettled: () => qc.invalidateQueries({ queryKey: qk }),
  });

  return {
    vistas: query.data ?? [],
    isLoading: query.isLoading,
    createVista,
    updateVista,
    deleteVista,
    duplicateVista,
    reorderVistas,
  };
}

/** Fetch a single vista by share token.
 *  RLS handles access: owners see their own vistas, anon users only see is_shared=true. */
export function useVistaCompartida(shareToken: string | undefined) {
  return useQuery({
    queryKey: ["vista-compartida", shareToken],
    queryFn: async () => {
      const { data, error } = await (supabase as any)
        .from("vistas")
        .select("*")
        .eq("share_token", shareToken)
        .single();
      if (error) throw error;
      return data as Vista;
    },
    enabled: !!shareToken,
  });
}

/** Fetch blocks for a shared vista (no auth required) */
export function useBloquesCompartidos(vistaId: string | undefined) {
  return useQuery({
    queryKey: ["bloques-compartidos", vistaId],
    queryFn: async () => {
      const { data, error } = await (supabase as any)
        .from("bloques_dashboard")
        .select("*")
        .eq("vista_id", vistaId)
        .order("orden", { ascending: true });
      if (error) throw error;
      return data as any[];
    },
    enabled: !!vistaId,
  });
}
