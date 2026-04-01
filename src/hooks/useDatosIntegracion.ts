import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { usePublicView } from "@/contexts/PublicViewContext";
import { subDays, startOfDay, startOfHour } from "date-fns";

/** Stable "since" timestamp — only changes when the hour rolls over,
 *  preventing React Query key churn on every render. */
function useStableSince(daysAgo: number): string {
  return useMemo(
    () => subDays(startOfHour(new Date()), daysAgo).toISOString(),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [daysAgo, Math.floor(Date.now() / 3_600_000)] // changes once per hour
  );
}

function useStableStartOfDay(): string {
  return useMemo(
    () => startOfDay(new Date()).toISOString(),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [Math.floor(Date.now() / 86_400_000)] // changes once per day
  );
}

export interface DatoIntegracion {
  id: string;
  integracion_usuario_id: string;
  parcela_id: string | null;
  tipo_dato: string;
  valor: Record<string, any>;
  timestamp: string;
  created_at: string | null;
}

// ── Typed value interfaces ──────────────────────────────────

export interface ClimaInvernaderoValor {
  temperatura: number;
  humedad: number;
  co2: number;
  luz: number;
  riego_activo?: boolean;
}

export interface PosicionGPSValor {
  lat: number;
  lng: number;
  velocidad?: number;
  maquina?: string;
  cobertura_ha?: number;
}

export interface ProduccionLecheValor {
  litros: number;
  vacas_ordenadas?: number;
  promedio_vaca?: number;
  calidad?: string;
}

export interface LecturaSueloValor {
  humedad: number;
  temperatura: number;
  ph?: number;
  ec?: number;
  n?: number;
  p?: number;
  k?: number;
}

// ── Core hook ───────────────────────────────────────────────

interface DatosOptions {
  limit?: number;
  desde?: string; // ISO date
  hasta?: string; // ISO date
}

export function useDatosIntegracion(
  parcelaId: string | undefined,
  tipoDato: string | undefined,
  options?: DatosOptions
) {
  const { user } = useAuth();
  const { isPublicView } = usePublicView();
  const { limit = 100, desde, hasta } = options ?? {};

  return useQuery({
    queryKey: ["datos-integracion", parcelaId, tipoDato, limit, desde, hasta],
    queryFn: async () => {
      let q = (supabase as any)
        .from("datos_integracion")
        .select("*")
        .order("timestamp", { ascending: false })
        .limit(limit);

      if (tipoDato) q = q.eq("tipo_dato", tipoDato);
      if (desde) q = q.gte("timestamp", desde);
      if (hasta) q = q.lte("timestamp", hasta);

      const { data, error } = await q;
      if (error) throw error;
      return data as DatoIntegracion[];
    },
    enabled: !!user || isPublicView,
  });
}

// ── Typed wrappers ──────────────────────────────────────────

/** Clima invernadero: último dato + array para gráfica (últimas 24h) */
export function useDatosClimaInvernadero(parcelaId: string | undefined) {
  const desde = useStableSince(1);

  const query = useDatosIntegracion(parcelaId, "clima_invernadero", {
    limit: 200,
    desde,
  });

  const datos = query.data ?? [];
  const ultimo = datos[0] ?? null;
  const serie = [...datos].reverse();

  return {
    ...query,
    ultimo: ultimo
      ? { ...ultimo, valor: ultimo.valor as ClimaInvernaderoValor }
      : null,
    serie: serie.map((d) => ({
      timestamp: d.timestamp,
      ...(d.valor as ClimaInvernaderoValor),
    })),
  };
}

/** GPS tractores: última posición + ruta más reciente (últimos 14 días).
 *  Looks back 14 days so demo/seeded data is always visible. */
export function useDatosGPS(parcelaId: string | undefined) {
  const desde = useStableSince(14);

  const query = useDatosIntegracion(parcelaId, "posicion_gps", {
    limit: 500,
    desde,
  });

  const datos = query.data;

  // Group by calendar day and pick the most recent day with data.
  // Wrapped in useMemo so downstream refs are stable across re-renders.
  const { ultimaPosicion, ultimoTimestamp, rutaDelDia, latestDay } = useMemo(() => {
    const items = datos ?? [];
    if (items.length === 0)
      return { ultimaPosicion: null, ultimoTimestamp: null as string | null, rutaDelDia: [] as PosicionGPSValor[], latestDay: null as string | null };

    const byDay = new Map<string, typeof items>();
    for (const d of items) {
      const day = d.timestamp.slice(0, 10); // YYYY-MM-DD
      if (!byDay.has(day)) byDay.set(day, []);
      byDay.get(day)!.push(d);
    }

    const ld = [...byDay.keys()].sort().pop() ?? null;
    const dayData = ld ? byDay.get(ld)! : [];

    const last = dayData[0] ?? null;
    return {
      ultimaPosicion: last ? (last.valor as PosicionGPSValor) : null,
      /** ISO timestamp of the most recent GPS record */
      ultimoTimestamp: last?.timestamp ?? null,
      rutaDelDia: [...dayData].reverse().map((d) => d.valor as PosicionGPSValor),
      latestDay: ld,
    };
  }, [datos]);

  return {
    ...query,
    ultimaPosicion,
    ultimoTimestamp,
    rutaDelDia,
    latestDay,
  };
}

/** Producción leche: producción de hoy + últimos 30 días para gráfica */
export function useDatosProduccionLeche(parcelaId: string | undefined) {
  const desde = useStableSince(30);

  const query = useDatosIntegracion(parcelaId, "produccion_leche", {
    limit: 60,
    desde,
  });

  const datos = query.data ?? [];
  const hoy = datos[0] ?? null;
  const serie = [...datos].reverse();

  return {
    ...query,
    hoy: hoy ? { ...hoy, valor: hoy.valor as ProduccionLecheValor } : null,
    serie: serie.map((d) => ({
      timestamp: d.timestamp,
      ...(d.valor as ProduccionLecheValor),
    })),
  };
}

/** Lecturas de suelo: último dato + serie temporal (últimos 7 días) */
export function useDatosSuelo(parcelaId: string | undefined) {
  const desde = useStableSince(7);

  // Query without tipo_dato filter to catch both legacy "sensor_suelo"
  // and current "lectura_suelo" values
  const query = useDatosIntegracion(parcelaId, undefined, {
    limit: 200,
    desde,
  });

  const datos = (query.data ?? []).filter(
    (d) => d.tipo_dato === "lectura_suelo" || d.tipo_dato === "sensor_suelo"
  );
  const ultimo = datos[0] ?? null;
  const serie = [...datos].reverse();

  return {
    ...query,
    ultimo: ultimo
      ? { ...ultimo, valor: ultimo.valor as LecturaSueloValor }
      : null,
    serie: serie.map((d) => ({
      timestamp: d.timestamp,
      ...(d.valor as LecturaSueloValor),
    })),
  };
}
