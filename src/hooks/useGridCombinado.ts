import { useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { renderGridToDataUrl } from '@/lib/colormaps';
import type { AnalisisSatelital } from '@/hooks/useAnalisisSatelital';

export interface GridCombinado {
  fecha: string;
  parcela_id: string;
  rows: number;
  cols: number;
  bounds?: { north: number; south: number; east: number; west: number };
  indices: Record<string, (number | null)[][]>;
}

function parseMeta(metadata: any): any {
  let meta = metadata;
  if (Array.isArray(meta)) meta = meta[0];
  if (typeof meta === 'string') {
    try { meta = JSON.parse(meta); } catch { return null; }
  }
  return meta;
}

function extractStoragePath(url: string, bucket: string): string {
  const publicPattern = `/storage/v1/object/public/${bucket}/`;
  const idx = url.indexOf(publicPattern);
  if (idx !== -1) return url.substring(idx + publicPattern.length);
  const altPattern = `/storage/v1/object/${bucket}/`;
  const idx2 = url.indexOf(altPattern);
  if (idx2 !== -1) return url.substring(idx2 + altPattern.length);
  return url;
}

/** Try to download a grid file at the given path using download → public → signed strategies */
async function tryDownloadGrid(bucket: string, path: string): Promise<GridCombinado | null> {
  // Strategy 1: Direct download through Supabase SDK (handles auth)
  try {
    const { data, error } = await supabase.storage.from(bucket).download(path);
    if (data && !error) {
      const text = await data.text();
      const json = JSON.parse(text);
      console.log(`[SG:overlay] grid loaded (download "${path}"): indices=[${Object.keys(json?.indices || {}).join(',')}], bounds=${!!json?.bounds}`);
      return json as GridCombinado;
    }
  } catch { /* fall through */ }

  // Strategy 2: Public URL (for buckets with public access)
  try {
    const { data: pub } = supabase.storage.from(bucket).getPublicUrl(path);
    if (pub?.publicUrl) {
      const res = await fetch(pub.publicUrl);
      if (res.ok) {
        const json = await res.json();
        console.log(`[SG:overlay] grid loaded (public "${path}"): indices=[${Object.keys(json?.indices || {}).join(',')}], bounds=${!!json?.bounds}`);
        return json as GridCombinado;
      }
    }
  } catch { /* fall through */ }

  // Strategy 3: Signed URL
  try {
    const { data: signed, error: signErr } = await supabase.storage
      .from(bucket)
      .createSignedUrl(path, 3600);
    if (signed?.signedUrl && !signErr) {
      const res = await fetch(signed.signedUrl);
      if (res.ok) {
        const json = await res.json();
        console.log(`[SG:overlay] grid loaded (signed "${path}"): indices=[${Object.keys(json?.indices || {}).join(',')}], bounds=${!!json?.bounds}`);
        return json as GridCombinado;
      }
    }
  } catch { /* fall through */ }

  return null;
}

/**
 * Fetch grid_combinado.json from Supabase Storage.
 * Tries exact date path first, then falls back to the latest available grid file.
 */
export async function fetchGridFromStorage(
  parcelaId: string,
  fechaCaptura: string,
  metadata: any,
): Promise<GridCombinado | null> {
  const bucket = 'analisis-satelital';
  const meta = parseMeta(metadata);
  const fecha = fechaCaptura.split('T')[0];

  // Build candidate paths from metadata
  const gridUrl = meta?.grid_combinado_url ?? meta?.grids?.grid_combinado_url ?? meta?.grids?.combinado;

  const paths: string[] = [];
  if (gridUrl) paths.push(extractStoragePath(gridUrl, bucket));
  paths.push(`${parcelaId}/${fecha}_grid_combinado.json`);

  console.log(`[SG:overlay] fetchGrid: parcela=${parcelaId}, fecha=${fecha}, metaKeys=${meta ? Object.keys(meta).join(',') : 'null'}, paths=[${paths.join(' | ')}]`);

  // Try each candidate path
  for (const path of paths) {
    const result = await tryDownloadGrid(bucket, path);
    if (result) return result;
  }

  // Exact date not found — list files and use the latest available grid
  console.warn(`[SG:overlay] exact grid not found for ${fecha}, searching for latest available...`);
  try {
    const { data: files } = await supabase.storage.from(bucket).list(parcelaId, {
      limit: 200,
      sortBy: { column: 'name', order: 'desc' },
    });

    if (files && files.length > 0) {
      const gridFiles = files
        .filter(f => f.name.endsWith('_grid_combinado.json'))
        .sort((a, b) => b.name.localeCompare(a.name)); // newest first

      if (gridFiles.length > 0) {
        const latestFile = gridFiles[0].name;
        console.log(`[SG:overlay] using latest grid: ${latestFile} (${gridFiles.length} available)`);
        const result = await tryDownloadGrid(bucket, `${parcelaId}/${latestFile}`);
        if (result) return result;
      } else {
        console.warn(`[SG:overlay] no grid_combinado files in "${parcelaId}/". Files: ${files.map(f => f.name).join(', ')}`);
      }
    } else {
      console.warn(`[SG:overlay] directory "${parcelaId}/" is empty`);
    }
  } catch (e) {
    console.warn(`[SG:overlay] could not list files in "${parcelaId}/":`, e);
  }

  return null;
}

/**
 * Fetch the combined grid JSON for a specific analysis.
 * Tries metadata grid_combinado_url first, then convention path.
 */
export function useGridCombinado(
  parcelaId: string | undefined,
  fechaCaptura: string | undefined,
  metadata?: any,
) {
  return useQuery<GridCombinado | null>({
    queryKey: ['grid-combinado', parcelaId, fechaCaptura],
    queryFn: async () => {
      if (!parcelaId || !fechaCaptura) return null;
      return fetchGridFromStorage(parcelaId, fechaCaptura, metadata);
    },
    enabled: !!parcelaId && !!fechaCaptura,
    retry: false,
    staleTime: 30 * 60 * 1000,
    gcTime: 60 * 60 * 1000,
  });
}

/**
 * Returns an overlay data URL for a given analysis and index.
 * Downloads grid_combinado.json and renders to canvas.
 */
export function useIndexOverlayUrl(
  analisis: AnalisisSatelital | null,
  indice: string,
): { url: string | null; isLoading: boolean; bounds: GridCombinado['bounds'] | null } {
  const { data: grid, isLoading } = useGridCombinado(
    analisis?.parcela_id,
    analisis?.fecha_captura,
    analisis?.metadata,
  );

  const url = useMemo(() => {
    if (!grid?.indices?.[indice]) {
      if (grid) {
        console.warn(`[SG:overlay] useIndexOverlayUrl: "${indice}" not in grid. Available indices: [${Object.keys(grid.indices || {}).join(', ')}]`);
      }
      return null;
    }
    const result = renderGridToDataUrl(grid.indices[indice], indice);
    if (!result) console.warn(`[SG:overlay] useIndexOverlayUrl: renderGridToDataUrl returned null for "${indice}"`);
    return result;
  }, [grid, indice]);

  return {
    url,
    isLoading: !!analisis && isLoading,
    bounds: grid?.bounds ?? null,
  };
}
