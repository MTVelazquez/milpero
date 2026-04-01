import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";

export interface Automatizacion {
  id: string;
  usuario_id: string;
  parcela_id: string | null;
  nombre: string;
  descripcion: string | null;
  tipo: string;
  condicion: Record<string, any>;
  accion: Record<string, any>;
  activa: boolean;
  ultima_ejecucion: string | null;
  created_at: string | null;
}

export function useAutomatizaciones() {
  const { user } = useAuth();
  const qc = useQueryClient();
  const qk = ["automatizaciones", user?.id];

  const query = useQuery({
    queryKey: qk,
    queryFn: async () => {
      const { data, error } = await (supabase as any)
        .from("automatizaciones")
        .select("*")
        .eq("usuario_id", user!.id)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data as Automatizacion[];
    },
    enabled: !!user,
  });

  const createAutomatizacion = useMutation({
    mutationFn: async (
      auto: Omit<Automatizacion, "id" | "usuario_id" | "ultima_ejecucion" | "created_at">
    ) => {
      const { data, error } = await (supabase as any)
        .from("automatizaciones")
        .insert({ ...auto, usuario_id: user!.id })
        .select()
        .single();
      if (error) throw error;
      return data as Automatizacion;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: qk }),
  });

  const updateAutomatizacion = useMutation({
    mutationFn: async ({
      id,
      ...updates
    }: Partial<Automatizacion> & { id: string }) => {
      const { data, error } = await (supabase as any)
        .from("automatizaciones")
        .update(updates)
        .eq("id", id)
        .select()
        .single();
      if (error) throw error;
      return data as Automatizacion;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: qk }),
  });

  const deleteAutomatizacion = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await (supabase as any)
        .from("automatizaciones")
        .delete()
        .eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: qk }),
  });

  const seedDemoAutomatizaciones = useMutation({
    mutationFn: async () => {
      const demos: Omit<Automatizacion, "id" | "usuario_id" | "ultima_ejecucion" | "created_at">[] = [
        {
          parcela_id: null,
          nombre: "NDVI bajo → WhatsApp",
          descripcion: "Alerta cuando el índice de vegetación cae por debajo del umbral crítico",
          tipo: "alerta_umbral",
          condicion: { indice: "ndvi", operador: "<", valor: 0.35 },
          accion: { tipo: "whatsapp", mensaje: "Alerta: NDVI bajo en {parcela}. Valor: {valor}" },
          activa: true,
        },
        {
          parcela_id: null,
          nombre: "Temperatura invernadero > 32°C",
          descripcion: "Alerta cuando la temperatura del invernadero supera el límite seguro",
          tipo: "alerta_umbral",
          condicion: { indice: "temperatura", operador: ">", valor: 32 },
          accion: { tipo: "alerta", mensaje: "Temperatura alta en invernadero: {valor}°C" },
          activa: true,
        },
        {
          parcela_id: null,
          nombre: "Humedad suelo < 25% → Tarea de riego",
          descripcion: "Crea tarea automática de riego cuando la humedad baja demasiado",
          tipo: "alerta_umbral",
          condicion: { indice: "humedad_suelo", operador: "<", valor: 25 },
          accion: { tipo: "tarea", mensaje: "Riego urgente requerido en {parcela}" },
          activa: true,
        },
        {
          parcela_id: null,
          nombre: "Reporte semanal automático",
          descripcion: "Genera y envía un reporte semanal con el resumen de todos los indicadores",
          tipo: "reporte_programado",
          condicion: { frecuencia: "semanal", dia: "lunes", hora: "08:00" },
          accion: { tipo: "email", mensaje: "Reporte semanal SmartGrow" },
          activa: true,
        },
      ];
      const rows = demos.map((d) => ({ ...d, usuario_id: user!.id }));
      const { error } = await (supabase as any)
        .from("automatizaciones")
        .insert(rows);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: qk }),
  });

  return {
    automatizaciones: query.data ?? [],
    isLoading: query.isLoading,
    createAutomatizacion,
    updateAutomatizacion,
    deleteAutomatizacion,
    seedDemoAutomatizaciones,
  };
}
