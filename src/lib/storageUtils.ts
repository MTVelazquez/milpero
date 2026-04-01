import { supabase } from '@/integrations/supabase/client';

const SIGNED_URL_EXPIRY = 3600; // 1 hour

/**
 * Extracts the storage path from a full Supabase public URL.
 * e.g. "https://xxx.supabase.co/storage/v1/object/public/analisis-satelital/some/path.png"
 *   -> "some/path.png"
 */
function extractPathFromUrl(url: string, bucket: string): string | null {
  // Try pattern: /storage/v1/object/public/<bucket>/<path>
  const publicPattern = `/storage/v1/object/public/${bucket}/`;
  const idx = url.indexOf(publicPattern);
  if (idx !== -1) {
    return url.substring(idx + publicPattern.length);
  }
  // Try pattern: /storage/v1/object/<bucket>/<path>
  const altPattern = `/storage/v1/object/${bucket}/`;
  const idx2 = url.indexOf(altPattern);
  if (idx2 !== -1) {
    return url.substring(idx2 + altPattern.length);
  }
  // If it doesn't look like a supabase URL, return as-is path
  return url;
}

/**
 * Creates a signed URL for a file in a private Supabase storage bucket.
 * Returns null if the input is null/undefined or signing fails.
 */
export async function getSignedUrl(
  bucket: string,
  publicUrl: string | null | undefined
): Promise<string | null> {
  if (!publicUrl) return null;

  const path = extractPathFromUrl(publicUrl, bucket);
  if (!path) return null;

  const { data, error } = await supabase.storage
    .from(bucket)
    .createSignedUrl(path, SIGNED_URL_EXPIRY);

  if (error || !data?.signedUrl) {
    console.warn('Failed to create signed URL for', path, error);
    return null;
  }

  return data.signedUrl;
}

/**
 * No-op — pipeline no longer generates individual PNGs.
 * All overlays are rendered client-side from grid_combinado.json.
 * Kept for backward compatibility with callers.
 */
export async function resolveSignedImageUrls(_record: {
  imagen_ndvi_url?: string | null;
  imagen_ndmi_url?: string | null;
  imagen_evi_url?: string | null;
  imagen_rgb_url?: string | null;
  metadata?: any;
  parcela_id?: string;
  fecha_captura?: string;
}): Promise<Record<string, string | null>> {
  return {};
}
