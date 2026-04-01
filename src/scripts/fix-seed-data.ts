/**
 * fix-seed-data.ts
 *
 * Fixes demo/seed data in Supabase so the dashboard looks polished for demos.
 *
 * Usage:
 *   npx tsx src/scripts/fix-seed-data.ts
 *
 * Required env vars (set in .env or export before running):
 *   SUPABASE_URL          — e.g. https://xovuvazsflyqpspnanhm.supabase.co
 *   SUPABASE_SERVICE_KEY  — service-role key (NOT the anon key)
 */

import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = process.env.SUPABASE_URL ?? "";
if (!SUPABASE_URL) {
  console.error("❌ Missing env var SUPABASE_URL.");
  process.exit(1);
}
const SUPABASE_SERVICE_KEY =
  process.env.SUPABASE_SERVICE_KEY ??
  process.env.SUPABASE_SERVICE_ROLE_KEY ??
  "";

if (!SUPABASE_SERVICE_KEY) {
  console.error(
    "❌ Missing env var. Set SUPABASE_SERVICE_KEY (or SUPABASE_SERVICE_ROLE_KEY)."
  );
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY, {
  auth: { autoRefreshToken: false, persistSession: false },
});

// ────────────────────────────────────────────────────────────────
// Helpers
// ────────────────────────────────────────────────────────────────
/** Returns YYYY-MM-DD for date columns, or full ISO for timestamp columns */
function daysAgoDate(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString().split("T")[0]; // YYYY-MM-DD
}

function daysAgoISO(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() - n);
  d.setHours(10, 0, 0, 0);
  return d.toISOString();
}

function minutesAgo(n: number): string {
  return new Date(Date.now() - n * 60_000).toISOString();
}

function todayAt(hour: number): string {
  const d = new Date();
  d.setHours(hour, 0, 0, 0);
  return d.toISOString();
}

function buildMetadata(vals: {
  ndvi: number;
  ndmi: number;
  evi: number;
  savi: number;
  saludable: number;
  estres: number;
}) {
  return {
    estadisticas_detalladas: {
      ndvi: {
        promedio: vals.ndvi,
        min: +(vals.ndvi - 0.12).toFixed(2),
        max: +(vals.ndvi + 0.1).toFixed(2),
        std: 0.08,
      },
      ndmi: {
        promedio: vals.ndmi,
        min: +(vals.ndmi - 0.08).toFixed(2),
        max: +(vals.ndmi + 0.1).toFixed(2),
        std: 0.06,
      },
      evi: {
        promedio: vals.evi,
        min: +(vals.evi - 0.1).toFixed(2),
        max: +(vals.evi + 0.08).toFixed(2),
        std: 0.07,
      },
      savi: {
        promedio: vals.savi,
        min: +(vals.savi - 0.1).toFixed(2),
        max: +(vals.savi + 0.09).toFixed(2),
        std: 0.07,
      },
    },
    area_saludable_pct: vals.saludable,
    area_estres_pct: vals.estres,
  };
}

// ────────────────────────────────────────────────────────────────
// 1. Fix analisis_satelital
// ────────────────────────────────────────────────────────────────
async function fixAnalisisSatelital() {
  console.log("\n📡 Fixing analisis_satelital...");

  // Get all parcelas that have satellite data
  const { data: parcelas, error: pErr } = await supabase
    .from("analisis_satelital")
    .select("parcela_id")
    .order("fecha_captura", { ascending: false });

  if (pErr) throw pErr;

  const uniqueParcelaIds = [...new Set(parcelas.map((r: any) => r.parcela_id))];
  console.log(`  Found ${uniqueParcelaIds.length} parcela(s) with satellite data.`);

  const timeline = [
    {
      daysBack: 28,
      ndvi_promedio: 0.58, ndmi_promedio: 0.02, evi_promedio: 0.38, savi_promedio: 0.42,
      area_saludable_pct: 52, area_estres_pct: 22,
    },
    {
      daysBack: 21,
      ndvi_promedio: 0.65, ndmi_promedio: 0.08, evi_promedio: 0.44, savi_promedio: 0.48,
      area_saludable_pct: 62, area_estres_pct: 15,
    },
    {
      daysBack: 14,
      ndvi_promedio: 0.72, ndmi_promedio: 0.12, evi_promedio: 0.50, savi_promedio: 0.54,
      area_saludable_pct: 74, area_estres_pct: 10,
    },
    {
      daysBack: 7,
      ndvi_promedio: 0.76, ndmi_promedio: 0.15, evi_promedio: 0.53, savi_promedio: 0.58,
      area_saludable_pct: 80, area_estres_pct: 7,
    },
  ];

  for (const parcelaId of uniqueParcelaIds) {
    // Get the last 4 analyses for this parcela, ordered oldest first
    const { data: rows, error: rErr } = await supabase
      .from("analisis_satelital")
      .select("id, fecha_captura")
      .eq("parcela_id", parcelaId)
      .order("fecha_captura", { ascending: false })
      .limit(4);

    if (rErr) throw rErr;
    if (!rows || rows.length === 0) continue;

    // Reverse so index 0 = oldest
    const sorted = [...rows].reverse();

    for (let i = 0; i < sorted.length && i < timeline.length; i++) {
      const t = timeline[timeline.length - sorted.length + i]; // align to end of timeline
      if (!t) continue;

      const meta = buildMetadata({
        ndvi: t.ndvi_promedio,
        ndmi: t.ndmi_promedio,
        evi: t.evi_promedio,
        savi: t.savi_promedio,
        saludable: t.area_saludable_pct,
        estres: t.area_estres_pct,
      });

      const { error: uErr } = await supabase
        .from("analisis_satelital")
        .update({
          fecha_captura: daysAgoDate(t.daysBack),
          ndvi_promedio: t.ndvi_promedio,
          ndmi_promedio: t.ndmi_promedio,
          evi_promedio: t.evi_promedio,
          savi_promedio: t.savi_promedio,
          area_saludable_pct: t.area_saludable_pct,
          area_estres_pct: t.area_estres_pct,
          metadata: meta,
        })
        .eq("id", sorted[i].id);

      if (uErr) {
        console.error(`  ❌ Error updating ${sorted[i].id}:`, uErr.message);
      }
    }

    console.log(`  ✅ Parcela ${parcelaId}: updated ${Math.min(sorted.length, timeline.length)} analyses.`);
  }
}

// ────────────────────────────────────────────────────────────────
// 2. Fix GPS Tractores
// ────────────────────────────────────────────────────────────────
async function fixGpsTractores() {
  console.log("\n🚜 Fixing GPS tractor data...");

  const { data: rows, error } = await supabase
    .from("datos_integracion")
    .select("id, valor")
    .eq("tipo_dato", "posicion_gps")
    .order("timestamp", { ascending: false })
    .limit(10);

  if (error) throw error;
  if (!rows || rows.length === 0) {
    console.log("  ⚠️ No GPS records found, skipping.");
    return;
  }

  console.log(`  Found ${rows.length} GPS records to fix.`);

  for (let i = 0; i < rows.length; i++) {
    // Spread them over the last 30 minutes, most recent first
    const minsBack = 2 + i * 3; // 2, 5, 8, 11, 14, 17, 20, 23, 26, 29
    const ts = minutesAgo(minsBack);

    const existingValor = (rows[i].valor as any) || {};
    const updatedValor: any = { ...existingValor };

    if (i === 0) {
      // Most recent record — actively working
      updatedValor.velocidad = 8;
      updatedValor.cobertura_ha = 12.4;
    }

    const { error: uErr } = await supabase
      .from("datos_integracion")
      .update({
        timestamp: ts,
        valor: updatedValor,
      })
      .eq("id", rows[i].id);

    if (uErr) {
      console.error(`  ❌ Error updating GPS ${rows[i].id}:`, uErr.message);
    }
  }

  console.log(`  ✅ Updated ${rows.length} GPS records (last one "Hace 2 min").`);
}

// ────────────────────────────────────────────────────────────────
// 3. Fix Clima Invernadero
// ────────────────────────────────────────────────────────────────
async function fixClimaInvernadero() {
  console.log("\n🌡️  Fixing clima invernadero data...");

  const { data: rows, error } = await supabase
    .from("datos_integracion")
    .select("id, valor")
    .eq("tipo_dato", "clima_invernadero")
    .order("timestamp", { ascending: false })
    .limit(1);

  if (error) throw error;
  if (!rows || rows.length === 0) {
    console.log("  ⚠️ No clima invernadero records found, skipping.");
    return;
  }

  const existingValor = (rows[0].valor as any) || {};
  const updatedValor = {
    ...existingValor,
    temperatura: 24.8,
    humedad: 72,
    co2: 580,
  };

  const { error: uErr } = await supabase
    .from("datos_integracion")
    .update({
      timestamp: minutesAgo(3),
      valor: updatedValor,
    })
    .eq("id", rows[0].id);

  if (uErr) throw uErr;

  console.log("  ✅ Updated latest clima invernadero (Hace 3 min, 24.8°C, 72%, 580ppm).");
}

// ────────────────────────────────────────────────────────────────
// 4. Fix Producción Leche
// ────────────────────────────────────────────────────────────────
async function fixProduccionLeche() {
  console.log("\n🥛 Fixing produccion leche data...");

  const { data: rows, error } = await supabase
    .from("datos_integracion")
    .select("id, valor, timestamp")
    .eq("tipo_dato", "produccion_leche")
    .order("timestamp", { ascending: false })
    .limit(7);

  if (error) throw error;
  if (!rows || rows.length === 0) {
    console.log("  ⚠️ No produccion leche records found, skipping.");
    return;
  }

  const weeklyLitros = [1180, 1150, 1100, 1120, 1095, 1080, 1050]; // newest → oldest
  const sorted = rows; // already newest-first

  for (let i = 0; i < sorted.length && i < weeklyLitros.length; i++) {
    const litros = weeklyLitros[i];
    const vacas = 80;
    const promedio = +(litros / vacas).toFixed(1);

    const existingValor = (sorted[i].valor as any) || {};
    const updatedValor = {
      ...existingValor,
      litros,
      vacas_ordenadas: vacas,
      promedio_vaca: promedio,
    };

    const ts = i === 0 ? todayAt(6) : daysAgoISO(i);

    const { error: uErr } = await supabase
      .from("datos_integracion")
      .update({
        timestamp: ts,
        valor: updatedValor,
      })
      .eq("id", sorted[i].id);

    if (uErr) {
      console.error(`  ❌ Error updating leche ${sorted[i].id}:`, uErr.message);
    }
  }

  console.log(`  ✅ Updated ${Math.min(sorted.length, 7)} leche records (today: 1180L, trend: ↑).`);
}

// ────────────────────────────────────────────────────────────────
// 5. Fix Alertas
// ────────────────────────────────────────────────────────────────
async function fixAlertas() {
  console.log("\n🔔 Fixing alertas...");

  // Delete stale stress alerts that no longer match our improved data
  const { data: staleAlerts, error: sErr } = await supabase
    .from("alertas")
    .select("id, titulo")
    .or("titulo.ilike.%estrés%,titulo.ilike.%estres%,titulo.ilike.%60%");

  if (sErr) throw sErr;

  if (staleAlerts && staleAlerts.length > 0) {
    const ids = staleAlerts.map((a: any) => a.id);
    const { error: dErr } = await supabase
      .from("alertas")
      .delete()
      .in("id", ids);
    if (dErr) throw dErr;
    console.log(`  🗑️  Deleted ${ids.length} stale stress alert(s).`);
  }

  // Get a parcela_id to associate new alerts with
  const { data: parcelas } = await supabase
    .from("parcelas")
    .select("id, nombre")
    .limit(2);

  const parcelaId = parcelas?.[0]?.id ?? null;
  const parcelaName = parcelas?.[0]?.nombre ?? "Campo";
  const parcela2Id = parcelas?.[1]?.id ?? parcelaId;
  const parcela2Name = parcelas?.[1]?.nombre ?? "Parcela 2";

  const newAlerts = [
    {
      parcela_id: parcelaId,
      tipo: "humedad",
      severidad: "media",
      titulo: `Humedad baja en zona SW — ${parcelaName}`,
      descripcion:
        "El NDMI en el cuadrante suroeste registra 0.04, por debajo del umbral óptimo de 0.10. Considere programar riego suplementario.",
      reconocida: false,
      resuelta: false,
      veces_detectado: 2,
      metadata: {
        indice: "ndmi",
        valor_promedio: 0.04,
        zona_afectada: "SW",
      },
    },
    {
      parcela_id: parcela2Id,
      tipo: "plagas",
      severidad: "baja",
      titulo: `Posible actividad de plagas detectada — ${parcela2Name}`,
      descripcion:
        "Se detectó una caída localizada de NDVI de 0.76 a 0.52 en 0.3ha del borde norte. Puede indicar actividad de plagas incipiente. Recomendamos inspección en campo.",
      reconocida: false,
      resuelta: false,
      veces_detectado: 1,
      metadata: {
        indice: "ndvi",
        valor_promedio: 0.52,
        zona_afectada: "Norte",
      },
    },
    {
      parcela_id: parcelaId,
      tipo: "clima",
      severidad: "baja",
      titulo: "Helada pronosticada para el viernes",
      descripcion:
        "El pronóstico indica temperaturas de 2°C para la madrugada del viernes. Considere medidas de protección para cultivos sensibles.",
      reconocida: false,
      resuelta: false,
      veces_detectado: 1,
      metadata: {
        temperatura_pronosticada: 2,
      },
    },
  ];

  const { error: iErr } = await supabase.from("alertas").insert(newAlerts);
  if (iErr) throw iErr;

  console.log(`  ✅ Inserted ${newAlerts.length} realistic alerts.`);
}

// ────────────────────────────────────────────────────────────────
// Main
// ────────────────────────────────────────────────────────────────
async function main() {
  console.log("🌱 SmartGrow — Fix Seed Data");
  console.log("============================");

  try {
    await fixAnalisisSatelital();
    await fixGpsTractores();
    await fixClimaInvernadero();
    await fixProduccionLeche();
    await fixAlertas();

    console.log("\n✅ All seed data fixed successfully!");
  } catch (err) {
    console.error("\n❌ Fatal error:", err);
    process.exit(1);
  }
}

main();
