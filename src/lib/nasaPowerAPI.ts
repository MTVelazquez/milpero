/**
 * NASA POWER API wrapper — fetches monthly climate summaries.
 * Used by SeccionPronostico to overlay temperature / precipitation
 * onto the NDVI historical chart.
 */

interface MonthlyClimate {
  month: string;          // "YYYY-MM"
  tempMedia: number;      // °C
  precipAcum: number;     // mm
  humedadMedia: number;   // %
}

interface NasaPowerResponse {
  properties?: {
    parameter?: Record<string, Record<string, number>>;
  };
}

/**
 * Fetch monthly climate data from NASA POWER for a lat/lon range.
 * Makes 1 call per month with Promise.allSettled for resilience.
 */
export async function fetchClimaHistorico(
  lat: number,
  lon: number,
  months: string[],        // ["2024-01", "2024-02", ...]
): Promise<MonthlyClimate[]> {
  // Build date ranges for each month
  const calls = months.map((m) => {
    const [y, mo] = m.split("-").map(Number);
    const start = `${y}${String(mo).padStart(2, "0")}01`;
    const lastDay = new Date(y, mo, 0).getDate();
    const end = `${y}${String(mo).padStart(2, "0")}${String(lastDay).padStart(2, "0")}`;
    return { month: m, start, end };
  });

  const results = await Promise.allSettled(
    calls.map(async ({ month, start, end }) => {
      const url =
        `https://power.larc.nasa.gov/api/temporal/daily/point` +
        `?parameters=T2M,PRECTOTCORR,RH2M` +
        `&community=RE&longitude=${lon}&latitude=${lat}` +
        `&start=${start}&end=${end}&format=JSON`;

      const res = await fetch(url);
      if (!res.ok) throw new Error(`NASA POWER ${res.status}`);
      const data: NasaPowerResponse = await res.json();

      const params = data.properties?.parameter;
      if (!params) throw new Error("No parameter data");

      const avgValues = (record: Record<string, number> | undefined) => {
        if (!record) return null;
        const vals = Object.values(record).filter((v) => v !== -999);
        if (vals.length === 0) return null;
        return vals.reduce((a, b) => a + b, 0) / vals.length;
      };

      const sumValues = (record: Record<string, number> | undefined) => {
        if (!record) return null;
        const vals = Object.values(record).filter((v) => v !== -999);
        if (vals.length === 0) return null;
        return vals.reduce((a, b) => a + b, 0);
      };

      const tempMedia = avgValues(params.T2M);
      const precipAcum = sumValues(params.PRECTOTCORR);
      const humedadMedia = avgValues(params.RH2M);

      return {
        month,
        tempMedia: tempMedia ?? 0,
        precipAcum: precipAcum ?? 0,
        humedadMedia: humedadMedia ?? 0,
      } as MonthlyClimate;
    }),
  );

  return results
    .filter((r): r is PromiseFulfilledResult<MonthlyClimate> => r.status === "fulfilled")
    .map((r) => r.value);
}
