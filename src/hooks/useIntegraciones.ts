import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { usePublicView } from "@/contexts/PublicViewContext";

export interface Integracion {
  id: string;
  nombre: string;
  tipo: string;
  icono: string | null;
  descripcion: string | null;
  estado: string;
  config_schema: Record<string, any> | null;
  created_at: string | null;
}

export interface IntegracionUsuario {
  id: string;
  usuario_id: string;
  integracion_id: string;
  parcela_id: string | null;
  configuracion: Record<string, any> | null;
  estado: string;
  ultima_sincronizacion: string | null;
  created_at: string | null;
}

/** Catalog of all available integrations */
export function useIntegracionesCatalogo() {
  const { user } = useAuth();

  return useQuery({
    queryKey: ["integraciones-catalogo"],
    queryFn: async () => {
      const { data, error } = await (supabase as any)
        .from("integraciones")
        .select("*")
        .order("nombre");
      if (error) throw error;
      return data as Integracion[];
    },
    enabled: !!user,
  });
}

/** User's activated integrations, optionally filtered by parcela */
export function useIntegracionesUsuario(parcelaId?: string) {
  const { user } = useAuth();

  return useQuery({
    queryKey: ["integraciones-usuario", user?.id, parcelaId ?? "all"],
    queryFn: async () => {
      let q = (supabase as any)
        .from("integraciones_usuario")
        .select("*, integracion:integraciones(*)")
        .eq("usuario_id", user!.id);

      if (parcelaId) {
        q = q.eq("parcela_id", parcelaId);
      }

      const { data, error } = await q;
      if (error) throw error;
      return data as (IntegracionUsuario & { integracion: Integracion })[];
    },
    enabled: !!user,
  });
}

/** Activate an integration for the current user */
export function useActivarIntegracion() {
  const { user } = useAuth();
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async (params: {
      integracion_id: string;
      parcela_id?: string | null;
      configuracion?: Record<string, any>;
    }) => {
      const { data, error } = await (supabase as any)
        .from("integraciones_usuario")
        .insert({
          usuario_id: user!.id,
          integracion_id: params.integracion_id,
          parcela_id: params.parcela_id ?? null,
          configuracion: params.configuracion ?? {},
          estado: "activa",
          ultima_sincronizacion: null,
        })
        .select("*, integracion:integraciones(*)")
        .single();
      if (error) throw error;
      return data as IntegracionUsuario & { integracion: Integracion };
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["integraciones-usuario"] });
    },
  });
}

/** Deactivate (pause) an integration */
export function useDesactivarIntegracion() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await (supabase as any)
        .from("integraciones_usuario")
        .update({ estado: "pausada" })
        .eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["integraciones-usuario"] });
    },
  });
}

/**
 * Check whether the user has an active integration of a given tipo
 * (e.g. "invernadero", "campo", "establo").
 * In public view mode, always returns connected: true so blocks render.
 */
export function useHasIntegracion(tipo: string | null) {
  const { isPublicView } = usePublicView();
  const { data: integraciones } = useIntegracionesUsuario();

  if (isPublicView || !tipo) return { connected: true, integracionUsuarioId: null };

  const match = integraciones?.find(
    (iu) =>
      iu.integracion?.tipo === tipo && iu.estado === "activa"
  );

  return {
    connected: !!match,
    integracionUsuarioId: match?.id ?? null,
  };
}
