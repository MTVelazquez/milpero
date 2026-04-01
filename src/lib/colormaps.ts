/** Colormap definitions — must match the Python pipeline exactly */
export const COLORMAPS: Record<string, { range: [number, number]; colors: string[] }> = {
  ndvi: {
    range: [-0.2, 1.0],
    colors: ['#d73027', '#fc8d59', '#fee08b', '#a6d96a', '#1a9850', '#006837'],
  },
  ndmi: {
    range: [-0.5, 0.5],
    colors: ['#8B0000', '#D2691E', '#F5F0E8', '#90C695', '#2E8B57', '#1E90FF', '#00008B'],
  },
  evi: {
    range: [0, 0.8],
    colors: ['#d73027', '#fc8d59', '#fee08b', '#a6d96a', '#1a9850', '#006837'],
  },
  savi: {
    range: [0, 0.7],
    colors: ['#d73027', '#fc8d59', '#fee08b', '#a6d96a', '#1a9850', '#006837'],
  },
  gndvi: {
    range: [-0.2, 0.8],
    colors: ['#d73027', '#fc8d59', '#fee08b', '#a6d96a', '#1a9850', '#006837'],
  },
  ndre: {
    range: [-0.2, 0.6],
    colors: ['#d73027', '#fc8d59', '#fee08b', '#78c679', '#238443'],
  },
};

export const COLORMAP_LABELS: Record<string, { low: string; mid: string; high: string }> = {
  ndvi: { low: 'Estres', mid: 'Normal', high: 'Sano' },
  ndmi: { low: 'Seco', mid: 'Normal', high: 'Humedo' },
  evi: { low: 'Bajo vigor', mid: 'Normal', high: 'Alto vigor' },
  savi: { low: 'Bajo', mid: 'Normal', high: 'Sano' },
  gndvi: { low: 'Baja clorofila', mid: 'Normal', high: 'Alta clorofila' },
  ndre: { low: 'Bajo N', mid: 'Normal', high: 'Alto N' },
};

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace('#', '');
  return [
    parseInt(h.substring(0, 2), 16),
    parseInt(h.substring(2, 4), 16),
    parseInt(h.substring(4, 6), 16),
  ];
}

/** Interpolate a value through a colormap. Returns [r, g, b, a]. */
export function interpolateColor(
  value: number,
  range: [number, number],
  colors: string[],
): [number, number, number, number] {
  const [min, max] = range;
  const t = Math.max(0, Math.min(1, (value - min) / (max - min)));

  const segCount = colors.length - 1;
  const segIndex = Math.min(Math.floor(t * segCount), segCount - 1);
  const segT = t * segCount - segIndex;

  const c0 = hexToRgb(colors[segIndex]);
  const c1 = hexToRgb(colors[segIndex + 1]);

  return [
    Math.round(c0[0] + (c1[0] - c0[0]) * segT),
    Math.round(c0[1] + (c1[1] - c0[1]) * segT),
    Math.round(c0[2] + (c1[2] - c0[2]) * segT),
    255,
  ];
}

/** Render a 2D grid of index values to a PNG data URL via an offscreen canvas. */
export function renderGridToDataUrl(
  gridData: (number | null)[][],
  indice: string,
): string | null {
  if (!Array.isArray(gridData) || gridData.length === 0) {
    console.warn('[SG:overlay] renderGrid: gridData is not a valid array');
    return null;
  }
  const rows = gridData.length;
  const cols = Array.isArray(gridData[0]) ? gridData[0].length : 0;
  if (cols === 0) {
    console.warn('[SG:overlay] renderGrid: cols=0, first row:', gridData[0]);
    return null;
  }

  const canvas = document.createElement('canvas');
  canvas.width = cols;
  canvas.height = rows;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    console.warn('[SG:overlay] renderGrid: no 2d context');
    return null;
  }

  const imgData = ctx.createImageData(cols, rows);
  const cmap = COLORMAPS[indice] ?? COLORMAPS.ndvi;

  let filledPixels = 0;
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const rawVal = gridData[y]?.[x];
      const idx = (y * cols + x) * 4;
      // Handle both number and numeric string values from grid JSON
      const val = rawVal != null ? (typeof rawVal === 'number' ? rawVal : Number(rawVal)) : null;

      if (val == null || isNaN(val)) {
        imgData.data[idx] = 0;
        imgData.data[idx + 1] = 0;
        imgData.data[idx + 2] = 0;
        imgData.data[idx + 3] = 0;
      } else {
        const [r, g, b, a] = interpolateColor(val, cmap.range, cmap.colors);
        imgData.data[idx] = r;
        imgData.data[idx + 1] = g;
        imgData.data[idx + 2] = b;
        imgData.data[idx + 3] = a;
        filledPixels++;
      }
    }
  }

  if (filledPixels === 0) {
    console.warn(`[SG:overlay] renderGrid ${indice}: all pixels transparent (0/${cols * rows})`);
    return null;
  }

  ctx.putImageData(imgData, 0, 0);
  const dataUrl = canvas.toDataURL('image/png');
  console.log(`[SG:overlay] renderGrid ${indice}: ${cols}×${rows}, filled=${filledPixels}/${cols * rows}, url.len=${dataUrl.length}`);
  return dataUrl;
}

/**
 * Resolve an overlay image for a given analysis + index as a data URL.
 * Downloads grid_combinado.json from Storage and renders to canvas.
 * Works in imperative (non-hook) contexts like PDF generation and reports.
 * Uses the same fetchGridFromStorage logic (with latest-file fallback).
 */
export async function resolveOverlayDataUrl(
  analisis: { metadata?: any; parcela_id: string; fecha_captura: string; [k: string]: any },
  indice: string,
  _options?: {
    signUrl?: (path: string) => Promise<string | null>;
    fetchAsB64?: (url: string) => Promise<string | null>;
  },
): Promise<string | null> {
  if (!analisis.parcela_id || !analisis.fecha_captura) return null;

  try {
    const { fetchGridFromStorage } = await import('@/hooks/useGridCombinado');
    const grid = await fetchGridFromStorage(analisis.parcela_id, analisis.fecha_captura, analisis.metadata);
    if (!grid) return null;
    const gridData = grid?.indices?.[indice];
    if (!gridData) return null;
    return renderGridToDataUrl(gridData, indice);
  } catch {
    return null;
  }
}
