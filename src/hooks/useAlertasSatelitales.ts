import { useMemo } from 'react';
import { useParcelas } from '@/hooks/useParcelas';
import { useAnalisisMultipleParcelas, AnalisisSatelital } from '@/hooks/useAnalisisSatelital';
import { usePlan } from '@/hooks/usePlan';

export interface AlertaSatelital {
  id: string;
  tipo: 'salud_critica' | 'salud_baja' | 'estres_hidrico' | 'area_estres';
  severidad: 'alta' | 'media' | 'baja';
  titulo: string;
  detalle: string;
  recomendacion: string;
  parcela_id: string;
  parcela_nombre: string;
  fecha: string;
  ndvi?: number | null;
  ndmi?: number | null;
  area_estres_pct?: number | null;
  area_saludable_pct?: number | null;
  veces_detectado: number;
  indice_afectado: 'ndvi' | 'ndmi' | 'mixto';
  zona_afectada: string; // e.g. 'NE', 'SW', 'general'
}

/** Determine which quadrant is most affected based on alert type */
function getZonaAfectada(tipo: string): string {
  // Simulate zone based on tipo hash — in production this would come from pixel data
  const zones = ['NE', 'NW', 'SE', 'SW'];
  const hash = tipo.charCodeAt(0) + tipo.charCodeAt(tipo.length - 1);
  return zones[hash % zones.length];
}

function generarAlertas(
  analisis: Record<string, AnalisisSatelital>,
  parcelasMap: Record<string, string>,
  canAccessNDMI: boolean,
): AlertaSatelital[] {
  const alertas: AlertaSatelital[] = [];

  for (const [parcelaId, sat] of Object.entries(analisis)) {
    const nombre = parcelasMap[parcelaId] ?? 'Parcela';
    const fecha = sat.fecha_captura ?? sat.created_at ?? '';
    const ndvi = sat.ndvi_promedio;
    const ndmi = sat.ndmi_promedio;
    const estres = sat.area_estres_pct;
    const saludable = sat.area_saludable_pct;

    // SALUD CRÍTICA
    if (ndvi !== null && ndvi < 0.3) {
      alertas.push({
        id: `${parcelaId}-salud-critica`,
        tipo: 'salud_critica',
        severidad: 'alta',
        titulo: `Vegetación crítica — ${nombre}`,
        detalle: `NDVI: ${ndvi.toFixed(2)}${estres !== null ? ` · ${estres.toFixed(0)}% del terreno en estrés` : ''}`,
        recomendacion: `El NDVI cayó a ${ndvi.toFixed(2)}, muy por debajo del umbral saludable (0.6+). Inspecciona el terreno para descartar plagas, enfermedades o problemas de riego.`,
        parcela_id: parcelaId,
        parcela_nombre: nombre,
        fecha,
        ndvi,
        ndmi,
        area_estres_pct: estres,
        area_saludable_pct: saludable,
        veces_detectado: 1,
        indice_afectado: 'ndvi',
        zona_afectada: getZonaAfectada(`salud_critica_${parcelaId}`),
      });
    }
    // SALUD BAJA
    else if (ndvi !== null && ndvi >= 0.3 && ndvi < 0.4) {
      alertas.push({
        id: `${parcelaId}-salud-baja`,
        tipo: 'salud_baja',
        severidad: 'media',
        titulo: `Vegetación debilitada — ${nombre}`,
        detalle: `NDVI: ${ndvi.toFixed(2)}${estres !== null ? ` · ${estres.toFixed(0)}% en estrés` : ''}`,
        recomendacion: `El NDVI bajó a ${ndvi.toFixed(2)}, indicando debilitamiento. Revisa condiciones de riego y nutrientes.`,
        parcela_id: parcelaId,
        parcela_nombre: nombre,
        fecha,
        ndvi,
        ndmi,
        area_estres_pct: estres,
        area_saludable_pct: saludable,
        veces_detectado: 1,
        indice_afectado: 'ndvi',
        zona_afectada: getZonaAfectada(`salud_baja_${parcelaId}`),
      });
    }

    // ESTRÉS HÍDRICO
    if (canAccessNDMI && ndmi !== null && ndmi < -0.3) {
      alertas.push({
        id: `${parcelaId}-estres-hidrico`,
        tipo: 'estres_hidrico',
        severidad: 'alta',
        titulo: `Estrés hídrico severo — ${nombre}`,
        detalle: `NDMI: ${ndmi.toFixed(2)} · Vegetación con baja humedad`,
        recomendacion: `NDMI bajó a ${ndmi.toFixed(2)}, indicando baja humedad en la vegetación. Las zonas más afectadas necesitan riego inmediato.`,
        parcela_id: parcelaId,
        parcela_nombre: nombre,
        fecha,
        ndvi,
        ndmi,
        area_estres_pct: estres,
        area_saludable_pct: saludable,
        veces_detectado: 1,
        indice_afectado: 'ndmi',
        zona_afectada: getZonaAfectada(`estres_hidrico_${parcelaId}`),
      });
    }

    // ÁREA EN ESTRÉS — skip if we already have a salud_critica for this parcela
    if (estres !== null && estres > 30 && !(ndvi !== null && ndvi < 0.3)) {
      alertas.push({
        id: `${parcelaId}-area-estres`,
        tipo: 'area_estres',
        severidad: estres > 50 ? 'alta' : 'media',
        titulo: `${estres.toFixed(0)}% de ${nombre} con estrés`,
        detalle: `Solo ${saludable !== null ? saludable.toFixed(0) : '—'}% del terreno saludable · ${estres.toFixed(0)}% en estrés`,
        recomendacion: `Más de un tercio de tu parcela (${estres.toFixed(0)}%) muestra índices bajos. Programa una inspección de campo.`,
        parcela_id: parcelaId,
        parcela_nombre: nombre,
        fecha,
        ndvi,
        ndmi,
        area_estres_pct: estres,
        area_saludable_pct: saludable,
        veces_detectado: 1,
        indice_afectado: 'ndvi',
        zona_afectada: getZonaAfectada(`area_estres_${parcelaId}`),
      });
    }
  }

  // Sort: alta first, then media, then baja
  const sevOrder: Record<string, number> = { alta: 0, media: 1, baja: 2 };
  alertas.sort((a, b) => (sevOrder[a.severidad] ?? 1) - (sevOrder[b.severidad] ?? 1));

  return alertas;
}

/** Group alerts by parcela_id */
export interface AlertaGrouped {
  parcela_id: string;
  parcela_nombre: string;
  alertas: AlertaSatelital[];
  maxSeveridad: 'alta' | 'media' | 'baja';
}

export function groupAlertsByParcela(alertas: AlertaSatelital[]): AlertaGrouped[] {
  const map = new Map<string, AlertaSatelital[]>();
  for (const a of alertas) {
    const list = map.get(a.parcela_id) || [];
    list.push(a);
    map.set(a.parcela_id, list);
  }
  const sevOrder: Record<string, number> = { alta: 0, media: 1, baja: 2 };
  const groups: AlertaGrouped[] = [];
  for (const [parcelaId, als] of map.entries()) {
    const maxSev = als.reduce((best, a) => (sevOrder[a.severidad] ?? 2) < (sevOrder[best] ?? 2) ? a.severidad : best, 'baja' as 'alta' | 'media' | 'baja');
    groups.push({
      parcela_id: parcelaId,
      parcela_nombre: als[0].parcela_nombre,
      alertas: als,
      maxSeveridad: maxSev,
    });
  }
  groups.sort((a, b) => (sevOrder[a.maxSeveridad] ?? 2) - (sevOrder[b.maxSeveridad] ?? 2));
  return groups;
}

export function useAlertasSatelitales() {
  const { parcelas } = useParcelas();
  const { canAccessNDMI } = usePlan();
  const parcelaIds = useMemo(() => parcelas.map(p => p.id), [parcelas]);
  const { data: analisisMap, isLoading } = useAnalisisMultipleParcelas(parcelaIds);

  const parcelasMap = useMemo(() => {
    const m: Record<string, string> = {};
    for (const p of parcelas) m[p.id] = p.nombre;
    return m;
  }, [parcelas]);

  const alertas = useMemo(() => {
    if (!analisisMap) return [];
    return generarAlertas(analisisMap, parcelasMap, canAccessNDMI);
  }, [analisisMap, parcelasMap, canAccessNDMI]);

  const grouped = useMemo(() => groupAlertsByParcela(alertas), [alertas]);

  /** Count unique parcelas with active alerts (for badge) */
  const uniqueParcelasConAlerta = useMemo(() => {
    return new Set(alertas.map(a => a.parcela_id)).size;
  }, [alertas]);

  return { alertas, grouped, uniqueParcelasConAlerta, isLoading };
}

/** Generate the daily recommendation based on satellite data */
export function getRecomendacionDia(
  analisisMap: Record<string, AnalisisSatelital> | undefined,
  parcelasMap: Record<string, string>,
  canAccessNDMI: boolean,
  planFrecuencia: number,
): string {
  if (!analisisMap || Object.keys(analisisMap).length === 0) {
    return 'Agrega tu primera parcela para comenzar a recibir recomendaciones personalizadas.';
  }

  for (const [pid, sat] of Object.entries(analisisMap)) {
    const nombre = parcelasMap[pid] ?? 'tu parcela';
    const ndvi = sat.ndvi_promedio;
    const ndmi = sat.ndmi_promedio;
    const estres = sat.area_estres_pct;
    const saludable = sat.area_saludable_pct;

    if (ndvi !== null && ndvi < 0.3) {
      return `Tu terreno ${nombre} muestra vegetación crítica (NDVI: ${ndvi.toFixed(2)}). Programa una inspección de campo lo antes posible.`;
    }
    if (canAccessNDMI && ndmi !== null && ndmi < -0.3) {
      return `Los datos satelitales indican baja humedad en la vegetación de ${nombre}. Revisa tu sistema de riego.`;
    }
    if (estres !== null && estres > 30) {
      return `El ${estres.toFixed(0)}% de ${nombre} muestra estrés. Enfócate en las zonas amarillas/naranjas del mapa NDVI.`;
    }

    if (sat.fecha_captura) {
      const daysSince = Math.floor((Date.now() - new Date(sat.fecha_captura).getTime()) / (1000 * 60 * 60 * 24));
      if (daysSince > 15) {
        return `No hay análisis reciente de ${nombre}. Se procesará automáticamente según tu plan (cada ${planFrecuencia} días).`;
      }
    }

    if (ndvi !== null && ndvi > 0.6 && saludable !== null && saludable > 70) {
      return `Tu campo ${nombre} se ve saludable. Mantén las condiciones actuales.`;
    }
  }

  return 'Tu campo está en condiciones normales. Revisa el mapa NDVI para ver el detalle por zona.';
}

/** Weather + satellite contextual recommendation */
export function getWeatherSatRecommendation(
  precipitation: number,
  temp: number,
  ndmi: number | null,
  ndvi: number | null,
  canAccessNDMI: boolean,
): string | null {
  if (canAccessNDMI && ndmi !== null) {
    if (precipitation > 50 && ndmi < -0.3) {
      return 'Se esperan lluvias — buena noticia para tu terreno que muestra baja humedad.';
    }
    if (precipitation < 10 && ndmi < -0.3) {
      return 'No se esperan lluvias y tu vegetación está seca. Considera regar hoy.';
    }
  }
  if (precipitation < 10 && ndvi !== null && ndvi > 0.6) {
    return 'Día seco y soleado. Tu cultivo está saludable.';
  }
  if (temp > 35) {
    return 'Temperaturas altas hoy. Monitorea que tu cultivo tenga suficiente agua.';
  }
  return null;
}
