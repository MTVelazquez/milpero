import { supabase } from "@/integrations/supabase/client";

/** Fetch the centro_lat/centro_lng of a parcela (returns null if not found). */
async function getParcelaCenter(parcelaId: string | null): Promise<{ lat: number; lng: number } | null> {
  if (!parcelaId) return null;
  const { data } = await supabase
    .from("parcelas")
    .select("centro_lat, centro_lng")
    .eq("id", parcelaId)
    .single();
  if (data?.centro_lat != null && data?.centro_lng != null) {
    return { lat: data.centro_lat, lng: data.centro_lng };
  }
  return null;
}

/**
 * Seed 14 days of simulated data for a given integration type.
 * Used for demo/pilot when no real API is connected yet.
 */
export async function seedDemoData(
  integracionUsuarioId: string,
  tipo: string,
  parcelaId: string | null
) {
  const now = new Date();
  const records: {
    integracion_usuario_id: string;
    parcela_id: string | null;
    tipo_dato: string;
    valor: Record<string, any>;
    timestamp: string;
  }[] = [];

  // Fetch parcela center so GPS and other spatial data use real coordinates
  const center = await getParcelaCenter(parcelaId);
  const defaultLat = center?.lat ?? 20.5888;
  const defaultLng = center?.lng ?? -100.392;

  for (let d = 13; d >= 0; d--) {
    const ts = new Date(now);
    ts.setDate(ts.getDate() - d);
    ts.setHours(8 + Math.floor(Math.random() * 10), Math.floor(Math.random() * 60));

    switch (tipo) {
      case "invernadero":
        records.push({
          integracion_usuario_id: integracionUsuarioId,
          parcela_id: parcelaId,
          tipo_dato: "clima_invernadero",
          valor: {
            temperatura: +(22 + Math.random() * 8).toFixed(1),
            humedad: +(55 + Math.random() * 25).toFixed(1),
            co2: +(400 + Math.random() * 300).toFixed(0),
            luz: +(8000 + Math.random() * 12000).toFixed(0),
          },
          timestamp: ts.toISOString(),
        });
        break;

      case "campo":
        // GPS tractor positions — simulate a path around the parcela center
        {
          const baseLat = defaultLat + d * 0.0001;
          const baseLng = defaultLng + d * 0.00015;
          for (let h = 0; h < 3; h++) {
            const pointTs = new Date(ts);
            pointTs.setHours(8 + h * 3);
            records.push({
              integracion_usuario_id: integracionUsuarioId,
              parcela_id: parcelaId,
              tipo_dato: "posicion_gps",
              valor: {
                lat: +(baseLat + h * 0.001 + Math.random() * 0.0005).toFixed(6),
                lng: +(baseLng + h * 0.0008 + Math.random() * 0.0004).toFixed(6),
                velocidad: +(5 + Math.random() * 10).toFixed(1),
                maquina: "Tractor JD-01",
              },
              timestamp: pointTs.toISOString(),
            });
          }
        }
        break;

      case "establo":
        records.push({
          integracion_usuario_id: integracionUsuarioId,
          parcela_id: parcelaId,
          tipo_dato: "produccion_leche",
          valor: {
            litros: +(800 + Math.random() * 400).toFixed(0),
            vacas_ordenadas: Math.floor(45 + Math.random() * 15),
            promedio_vaca: +(18 + Math.random() * 8).toFixed(1),
            calidad: +(3.2 + Math.random() * 0.8).toFixed(2),
          },
          timestamp: ts.toISOString(),
        });
        break;

      case "suelo":
        records.push({
          integracion_usuario_id: integracionUsuarioId,
          parcela_id: parcelaId,
          tipo_dato: "lectura_suelo",
          valor: {
            humedad: +(30 + Math.random() * 30).toFixed(1),
            temperatura: +(18 + Math.random() * 6).toFixed(1),
            ph: +(5.5 + Math.random() * 2).toFixed(2),
            ec: +(0.8 + Math.random() * 1.2).toFixed(2),
            n: +(20 + Math.random() * 40).toFixed(0),
            p: +(10 + Math.random() * 25).toFixed(0),
            k: +(80 + Math.random() * 100).toFixed(0),
          },
          timestamp: ts.toISOString(),
        });
        break;

      case "aereo":
        // Only a few drone flights
        if (d % 4 === 0) {
          records.push({
            integracion_usuario_id: integracionUsuarioId,
            parcela_id: parcelaId,
            tipo_dato: "vuelo_dron",
            valor: {
              tipo_mision: "Ortomosaico RGB",
              area_cubierta_ha: +(5 + Math.random() * 15).toFixed(1),
              altitud_m: +(60 + Math.random() * 40).toFixed(0),
              imagenes: Math.floor(150 + Math.random() * 200),
              gsd_cm: +(1.5 + Math.random() * 1.5).toFixed(2),
            },
            timestamp: ts.toISOString(),
          });
        }
        break;

      default:
        break;
    }
  }

  if (records.length === 0) return 0;

  const { error } = await (supabase as any)
    .from("datos_integracion")
    .insert(records);

  if (error) throw error;

  // Update ultima_sincronizacion
  await (supabase as any)
    .from("integraciones_usuario")
    .update({ ultima_sincronizacion: now.toISOString() })
    .eq("id", integracionUsuarioId);

  return records.length;
}
