import { useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { resolveOverlayDataUrl } from "@/lib/colormaps";
import { fetchClimaHistorico } from "@/lib/nasaPowerAPI";
import { getSignedUrl } from "@/lib/storageUtils";
import type { AnalisisSatelital } from "@/hooks/useAnalisisSatelital";

const BUCKET = "analisis-satelital";

/** Get raw index value from analysis */
export function getValue(a: AnalisisSatelital, key: string): number | null {
  const direct: Record<string, keyof AnalisisSatelital> = {
    ndvi: "ndvi_promedio",
    ndmi: "ndmi_promedio",
    evi: "evi_promedio",
    savi: "savi_promedio",
  };
  if (direct[key]) {
    const v = a[direct[key]];
    return v != null ? Number(v) : null;
  }
  let meta = a.metadata;
  if (Array.isArray(meta)) meta = meta[0];
  if (typeof meta === "string") {
    try { meta = JSON.parse(meta); } catch { return null; }
  }
  return meta?.estadisticas_detalladas?.[key]?.promedio ?? null;
}

/** Parse metadata zones */
export function getZonas(a: AnalisisSatelital): Array<{ nombre: string; ndvi: number; estado: string }> | null {
  let meta = a.metadata;
  if (Array.isArray(meta)) meta = meta[0];
  if (typeof meta === "string") {
    try { meta = JSON.parse(meta); } catch { return null; }
  }
  const zonas = meta?.zonas;
  if (!zonas) return null;

  const labels: Record<string, string> = { NW: "Noroeste", NE: "Noreste", SW: "Suroeste", SE: "Sureste" };

  return Object.entries(labels)
    .map(([key, nombre]) => {
      const ndvi = zonas[key]?.ndvi_promedio ?? zonas[key]?.ndvi ?? null;
      if (ndvi == null) return null;
      let estado = "critico";
      if (ndvi > 0.6) estado = "excelente";
      else if (ndvi > 0.4) estado = "bueno";
      else if (ndvi > 0.3) estado = "atencion";
      return { nombre, ndvi: Number(ndvi), estado };
    })
    .filter(Boolean) as Array<{ nombre: string; ndvi: number; estado: string }>;
}

/** Compare last 2-4 analyses per zone to compute trends */
export function generateZonasTendencia(analisis: AnalisisSatelital[]) {
  // Need at least 2 analyses with zone data
  const withZones = analisis.filter((a) => {
    const z = getZonas(a);
    return z !== null && z.length > 0;
  });
  if (withZones.length < 2) return null;

  const recent = withZones.slice(-4); // last 4
  const ultimo = recent[recent.length - 1];
  const penultimo = recent[recent.length - 2];

  const zonasUltimo = getZonas(ultimo);
  const zonasPenultimo = getZonas(penultimo);
  if (!zonasUltimo || zonasUltimo.length === 0 || !zonasPenultimo || zonasPenultimo.length === 0) return null;

  return zonasUltimo.map((z) => {
    const prev = zonasPenultimo.find((p) => p.nombre === z.nombre);
    const delta = prev ? z.ndvi - prev.ndvi : 0;

    let tendencia: "mejorando" | "estable" | "empeorando" = "estable";
    if (delta > 0.03) tendencia = "mejorando";
    else if (delta < -0.03) tendencia = "empeorando";

    let estado: "saludable" | "atencion" | "critico" = "saludable";
    if (z.ndvi < 0.3) estado = "critico";
    else if (z.ndvi < 0.45) estado = "atencion";

    return {
      nombre: z.nombre,
      ndviActual: z.ndvi,
      tendencia,
      estado,
      delta,
    };
  });
}

/** Group analyses by month → NDVI band (min/max/avg), merge NASA POWER climate */
export async function generatePronostico(
  analisis: AnalisisSatelital[],
  lat: number,
  lon: number,
) {
  // Group by YYYY-MM
  const byMonth = new Map<string, number[]>();
  for (const a of analisis) {
    const fecha = a.fecha_captura?.split("T")[0];
    if (!fecha) continue;
    const ndvi = getValue(a, "ndvi");
    if (ndvi == null) continue;
    const month = fecha.slice(0, 7); // "YYYY-MM"
    if (!byMonth.has(month)) byMonth.set(month, []);
    byMonth.get(month)!.push(ndvi);
  }

  if (byMonth.size < 6) return null;

  const months = [...byMonth.keys()].sort();
  const bands = months.map((m) => {
    const vals = byMonth.get(m)!;
    return {
      month: m,
      ndviMin: Math.min(...vals),
      ndviMax: Math.max(...vals),
      ndviAvg: vals.reduce((a, b) => a + b, 0) / vals.length,
      tempMedia: null as number | null,
      precipAcum: null as number | null,
    };
  });

  // Fetch climate (best-effort)
  let climaDisponible = false;
  try {
    const clima = await fetchClimaHistorico(lat, lon, months);
    if (clima.length > 0) {
      climaDisponible = true;
      for (const c of clima) {
        const band = bands.find((b) => b.month === c.month);
        if (band) {
          band.tempMedia = c.tempMedia;
          band.precipAcum = c.precipAcum;
        }
      }
    }
  } catch {
    // NASA POWER unavailable — degrade gracefully
  }

  return { datos: bands, climaDisponible };
}

/** Rules engine: generate actionable recommendations from data */
export function generateRecomendaciones(
  analisis: AnalisisSatelital[],
  zonasTendencia: Array<{ nombre: string; ndviActual: number; tendencia: string; estado: string; delta: number }> | null,
) {
  const recs: Array<{ titulo: string; descripcion: string; prioridad: "alta" | "media" | "baja"; icono: string }> = [];
  const ultimo = analisis[analisis.length - 1];
  const ndvi = getValue(ultimo, "ndvi");
  const ndmi = getValue(ultimo, "ndmi");

  // Critical NDVI
  if (ndvi != null && ndvi < 0.3) {
    recs.push({
      titulo: "Revisión urgente del cultivo",
      descripcion: `El NDVI promedio (${ndvi.toFixed(3)}) indica estrés severo. Inspecciona el estado de las plantas, verifica el riego y busca plagas o enfermedades.`,
      prioridad: "alta",
      icono: "🚨",
    });
  } else if (ndvi != null && ndvi < 0.45) {
    recs.push({
      titulo: "Monitoreo cercano recomendado",
      descripcion: `El NDVI promedio (${ndvi.toFixed(3)}) muestra estrés moderado. Programa una revisión de campo en los próximos días.`,
      prioridad: "media",
      icono: "👀",
    });
  }

  // Low humidity
  if (ndmi != null && ndmi < 0.1) {
    recs.push({
      titulo: "Evaluar riego",
      descripcion: `El índice de humedad (NDMI: ${ndmi.toFixed(3)}) es bajo. Considera aumentar la frecuencia o volumen de riego.`,
      prioridad: "alta",
      icono: "💧",
    });
  }

  // Zone-specific problems
  if (zonasTendencia) {
    const criticas = zonasTendencia.filter((z) => z.estado === "critico");
    if (criticas.length > 0) {
      const nombres = criticas.map((z) => z.nombre).join(", ");
      recs.push({
        titulo: "Atención focalizada por zona",
        descripcion: `La${criticas.length > 1 ? "s" : ""} zona${criticas.length > 1 ? "s" : ""} ${nombres} muestra${criticas.length > 1 ? "n" : ""} estado crítico. Prioriza inspección y tratamiento en esa${criticas.length > 1 ? "s" : ""} área${criticas.length > 1 ? "s" : ""}.`,
        prioridad: "alta",
        icono: "📍",
      });
    }

    const empeorando = zonasTendencia.filter((z) => z.tendencia === "empeorando");
    if (empeorando.length > 0) {
      const nombres = empeorando.map((z) => z.nombre).join(", ");
      recs.push({
        titulo: "Tendencia negativa detectada",
        descripcion: `${nombres} muestra${empeorando.length > 1 ? "n" : ""} tendencia a la baja. Investiga posibles causas antes de que el problema se agrave.`,
        prioridad: "media",
        icono: "📉",
      });
    }
  }

  // Trend across time
  if (analisis.length >= 3) {
    const lastThree = analisis.slice(-3);
    const vals = lastThree.map((a) => getValue(a, "ndvi")).filter((v): v is number => v != null);
    if (vals.length === 3 && vals[2] > vals[0] + 0.05) {
      recs.push({
        titulo: "Mantener prácticas actuales",
        descripcion: "La tendencia reciente es positiva. Continúa con el manejo actual y monitorea para confirmar la mejora.",
        prioridad: "baja",
        icono: "✅",
      });
    }
  }

  // Always at least one recommendation
  if (recs.length === 0) {
    recs.push({
      titulo: "Continuar monitoreo",
      descripcion: "Los indicadores se encuentran en rangos normales. Programa tu próximo análisis satelital para dar seguimiento.",
      prioridad: "baja",
      icono: "📡",
    });
  }

  // Sort by priority
  const order = { alta: 0, media: 1, baja: 2 };
  recs.sort((a, b) => order[a.prioridad] - order[b.prioridad]);

  return recs;
}

export function useGenerarReporte() {
  const { user } = useAuth();
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async (parcelaId: string) => {
      if (!user) throw new Error("No autenticado");

      // 1. Fetch parcela
      const { data: parcela, error: pErr } = await (supabase as any)
        .from("parcelas")
        .select("id, nombre, cultivo, geojson, centro_lat, centro_lng")
        .eq("id", parcelaId)
        .single();
      if (pErr || !parcela) throw new Error("Parcela no encontrada");

      // 2. Fetch ALL analyses (oldest first)
      const { data: analisisRaw, error: aErr } = await (supabase as any)
        .from("analisis_satelital")
        .select("*")
        .eq("parcela_id", parcelaId)
        .order("fecha_captura", { ascending: true });
      if (aErr) throw aErr;
      const analisis = (analisisRaw ?? []) as AnalisisSatelital[];
      if (analisis.length === 0) throw new Error("Sin datos satelitales para esta parcela");

      const ultimo = analisis[analisis.length - 1];
      const anterior = analisis.length > 1 ? analisis[analisis.length - 2] : null;

      // 3. Fetch active alerts
      const { data: alertasRaw } = await (supabase as any)
        .from("alertas")
        .select("titulo, descripcion, severidad")
        .eq("parcela_id", parcelaId)
        .eq("resuelta", false);
      const alertas = alertasRaw ?? [];

      // 4. Create vista
      const { data: vista, error: vErr } = await (supabase as any)
        .from("vistas")
        .insert({
          usuario_id: user.id,
          titulo: `${parcela.nombre}${parcela.cultivo ? " — " + parcela.cultivo : ""}`,
          emoji: "🌿",
          slug: "temp",
          tipo: "memoria",
          is_shared: true,
          orden: 0,
        })
        .select()
        .single();
      if (vErr || !vista) throw new Error("Error creando memoria");

      // 5. Resolve overlay images (PNG with grid_combinado fallback)
      const signUrlHelper = (path: string) => getSignedUrl(BUCKET, path);
      const ndviOverlayUrl = await resolveOverlayDataUrl(ultimo, "ndvi", { signUrl: signUrlHelper });

      const galleryIndices = [
        { key: "ndvi", label: "NDVI — Vegetacion" },
        { key: "ndmi", label: "NDMI — Humedad" },
        { key: "evi", label: "EVI — Vigor" },
        { key: "savi", label: "SAVI — Suelo ajustado" },
        { key: "gndvi", label: "GNDVI — Clorofila" },
        { key: "ndre", label: "NDRE — Nitrogeno" },
      ];
      const galleryImages = await Promise.all(
        galleryIndices.map(async ({ key, label }) => {
          const url = await resolveOverlayDataUrl(ultimo, key, { signUrl: signUrlHelper });
          return url ? { url, label } : null;
        })
      );
      const validGallery = galleryImages.filter(Boolean);

      // 6. Build sections
      const fechaUltimo = ultimo.fecha_captura?.split("T")[0] ?? "";
      const ndviVal = getValue(ultimo, "ndvi");
      const ndmiVal = getValue(ultimo, "ndmi");
      const eviVal = getValue(ultimo, "evi");

      // Summary text
      let resumenMd = "";
      if (ndviVal != null) {
        if (ndviVal > 0.6) resumenMd = "Tu parcela se encuentra en **buen estado** de salud vegetal.";
        else if (ndviVal >= 0.4) resumenMd = "Tu parcela muestra signos de **estres moderado**.";
        else resumenMd = "Tu parcela necesita **atencion urgente**.";
      }
      // Trend
      if (anterior) {
        const prevNdvi = getValue(anterior, "ndvi");
        if (ndviVal != null && prevNdvi != null) {
          const diff = ndviVal - prevNdvi;
          const dir = diff > 0 ? "subio" : "bajo";
          resumenMd += `\n\nComparado con el analisis anterior, NDVI ${dir} ${Math.abs(diff).toFixed(3)}.`;
        }
      }
      // Worst zone
      const zonas = getZonas(ultimo);
      if (zonas && zonas.length > 0) {
        const peor = [...zonas].sort((a, b) => a.ndvi - b.ndvi)[0];
        resumenMd += `\n\nLa zona con mayor atencion es **${peor.nombre}** (NDVI: ${peor.ndvi.toFixed(3)}).`;
      }

      // Alertas text
      let alertasMd = "";
      if (alertas.length > 0) {
        alertasMd = alertas
          .map((a: any) => `### ${a.titulo}\n\n${a.descripcion}`)
          .join("\n\n");
      } else {
        alertasMd = "Sin alertas activas. Tu parcela esta en buen estado.";
      }

      // Chart data — all analyses
      const chartDatos = analisis.map((a) => {
        const row: Record<string, any> = { fecha: a.fecha_captura?.split("T")[0] ?? "" };
        for (const k of ["ndvi", "ndmi", "evi", "savi", "gndvi", "ndre"]) {
          const v = getValue(a, k);
          if (v != null) row[k] = v;
        }
        return row;
      });
      const chartIndices = ["ndvi", "ndmi", "evi", "savi", "gndvi", "ndre"].filter((k) =>
        chartDatos.some((d) => d[k] != null)
      );

      // Zone stats
      const zonasStats = zonas
        ? zonas.map((z) => ({
            label: z.nombre,
            valor: z.ndvi.toFixed(3),
            icono:
              z.estado === "excelente" ? "🟢"
              : z.estado === "bueno" ? "🟡"
              : z.estado === "atencion" ? "🟠"
              : "🔴",
          }))
        : [];

      // Generate new section data
      const zonasTendencia = generateZonasTendencia(analisis);
      const pronosticoData = await generatePronostico(
        analisis,
        parcela.centro_lat ?? 0,
        parcela.centro_lng ?? 0,
      );
      const recomendaciones = generateRecomendaciones(analisis, zonasTendencia);

      const secciones = [
        // 1. Portada
        {
          tipo: "portada",
          contenido: {
            titulo: "La memoria de tu parcela",
            subtitulo: `${parcela.nombre} — ${parcela.cultivo ?? ""}`,
            fecha: fechaUltimo,
            autor: "SmartGrow Ecosystem",
          },
          orden: 0,
        },
        // 2. Estadísticas actuales
        {
          tipo: "estadisticas",
          contenido: {
            titulo: "Estado actual",
            stats: [
              { label: "NDVI promedio", valor: ndviVal?.toFixed(3) ?? "—" },
              { label: "NDMI promedio", valor: ndmiVal?.toFixed(3) ?? "—" },
              { label: "Area saludable", valor: ultimo.area_saludable_pct != null ? `${Number(ultimo.area_saludable_pct).toFixed(0)}%` : "—", icono: "🌿" },
              { label: "Area en estres", valor: ultimo.area_estres_pct != null ? `${Number(ultimo.area_estres_pct).toFixed(0)}%` : "—", icono: "⚠️" },
            ],
          },
          orden: 1,
        },
        // Zonas tendencia (conditional)
        ...(zonasTendencia
          ? [{
              tipo: "zonas",
              contenido: {
                zonas: zonasTendencia,
                titulo: "¿Dónde poner atención?",
              },
              orden: 2,
            }]
          : []),
        // 3. Separador
        { tipo: "separador", contenido: { estilo: "onda" }, orden: 3 },
        // 4. Texto resumen
        { tipo: "texto", contenido: { markdown: resumenMd }, orden: 3 },
        // 5. Mapa multiespectral (fullscreen, scroll-driven index transitions)
        {
          tipo: "mapa_multiespectral",
          contenido: {
            geojson: parcela.geojson,
            parcela_id: parcelaId,
            parcela_nombre: parcela.nombre,
            fecha: fechaUltimo,
            indices: {
              ndvi: ndviVal,
              ndmi: ndmiVal,
              evi: eviVal,
              savi: getValue(ultimo, "savi"),
              gndvi: getValue(ultimo, "gndvi"),
              ndre: getValue(ultimo, "ndre"),
            },
          },
          orden: 4,
        },
        // 8. Zonas
        ...(zonasStats.length > 0
          ? [
              {
                tipo: "estadisticas",
                contenido: {
                  titulo: "Analisis por zona",
                  stats: zonasStats,
                },
                orden: 7,
              },
            ]
          : []),
        // 9. Evolución temporal
        {
          tipo: "grafica",
          contenido: {
            datos: chartDatos,
            indices: chartIndices,
            caption: "Evolucion historica del cultivo",
          },
          orden: 8,
        },
        // Pronóstico estacional (conditional)
        ...(pronosticoData
          ? [{
              tipo: "pronostico",
              contenido: {
                datos: pronosticoData.datos,
                titulo: "¿Qué esperar?",
                climaDisponible: pronosticoData.climaDisponible,
              },
              orden: 9,
            }]
          : []),
        // Recomendaciones
        {
          tipo: "recomendaciones",
          contenido: {
            recomendaciones,
            titulo: "¿Qué hacer?",
          },
          orden: 10,
        },
        // Alertas
        {
          tipo: "texto",
          contenido: {
            markdown: `## Alertas activas\n\n${alertasMd}`,
          },
          orden: 11,
        },
        // 11. CTA
        {
          tipo: "cta",
          contenido: {
            texto: "Memoria generada por SmartGrow Ecosystem",
            url: "https://smartgrow.eco",
            estilo: "banner",
          },
          orden: 10,
        },
      ];

      // Re-number orden for gaps from conditional sections
      secciones.forEach((s, i) => (s.orden = i));

      // 7. Insert all sections
      const { error: sErr } = await (supabase as any)
        .from("reporte_secciones")
        .insert(
          secciones.map((s) => ({
            vista_id: vista.id,
            tipo: s.tipo,
            contenido: s.contenido,
            orden: s.orden,
          }))
        );
      if (sErr) throw new Error("Error insertando secciones");

      return { shareToken: vista.share_token, vistaId: vista.id };
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["vistas"] });
    },
  });
}
