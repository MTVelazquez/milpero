// ─── Single source of truth for all vegetation index configurations ──────────

export interface IndexRange {
  min: number;
  max: number;
  scoreMin: number;
  scoreMax: number;
  color: string;
  bgColor: string;
  label: string;
  textColor: string;
}

export interface ColormapStop {
  value: number;
  color: string;
}

export interface IndexConfig {
  key: string;
  label: string;
  shortLabel: string;
  tabLabel: string;
  unit: string;
  description: string;
  ranges: IndexRange[];
  colormap: ColormapStop[];
  vmin: number;
  vmax: number;
  stressThreshold: number;
  healthyThreshold: number;
  metricsLabels: { healthy: string; stress: string };
  /** Convert raw index value to 0–100 score */
  toScore: (v: number) => number;
  /** Convert 0–100 score back to raw value */
  fromScore: (s: number) => number;
}

export const INDEX_CONFIG: Record<string, IndexConfig> = {
  ndvi: {
    key: 'ndvi',
    label: 'Salud del cultivo',
    shortLabel: 'NDVI',
    tabLabel: 'Salud',
    unit: '',
    description: '¿Qué tan sano está tu cultivo?',
    toScore: (v: number) => Math.round(Math.max(0, Math.min(100, ((v - 0) / (0.9 - 0)) * 100))),
    fromScore: (s: number) => (s / 100) * 0.9,
    ranges: [
      { min: -Infinity, max: 0.3, scoreMin: 0, scoreMax: 33, color: '#D32F2F', bgColor: '#FFEBEE', label: 'Crítico', textColor: '#D32F2F' },
      { min: 0.3, max: 0.5, scoreMin: 33, scoreMax: 56, color: '#FF9800', bgColor: '#FFF3E0', label: 'Bajo', textColor: '#E65100' },
      { min: 0.5, max: 0.65, scoreMin: 56, scoreMax: 72, color: '#FFC107', bgColor: '#FFFDE7', label: 'Moderado', textColor: '#F57F17' },
      { min: 0.65, max: 0.8, scoreMin: 72, scoreMax: 89, color: '#8BC34A', bgColor: '#F1F8E9', label: 'Saludable', textColor: '#33691E' },
      { min: 0.8, max: Infinity, scoreMin: 89, scoreMax: 100, color: '#2E7D32', bgColor: '#E8F5E9', label: 'Excelente', textColor: '#1B5E20' },
    ],
    colormap: [
      { value: -0.2, color: '#d73027' },
      { value: 0.1, color: '#fc8d59' },
      { value: 0.3, color: '#fee08b' },
      { value: 0.5, color: '#a6d96a' },
      { value: 0.7, color: '#1a9850' },
      { value: 1.0, color: '#006837' },
    ],
    vmin: -0.2,
    vmax: 1.0,
    stressThreshold: 0.4,
    healthyThreshold: 0.6,
    metricsLabels: { healthy: 'Área saludable', stress: 'Área en estrés' },
  },
  ndmi: {
    key: 'ndmi',
    label: 'Humedad de la vegetación',
    shortLabel: 'NDMI',
    tabLabel: 'Humedad',
    unit: '',
    description: 'Humedad de la vegetación',
    toScore: (v: number) => Math.round(Math.max(0, Math.min(100, ((v - (-0.3)) / (0.5 - (-0.3))) * 100))),
    fromScore: (s: number) => (s / 100) * 0.8 - 0.3,
    ranges: [
      { min: -Infinity, max: -0.2, scoreMin: 0, scoreMax: 13, color: '#D32F2F', bgColor: '#FFEBEE', label: 'Déficit severo', textColor: '#D32F2F' },
      { min: -0.2, max: 0.0, scoreMin: 13, scoreMax: 38, color: '#FF9800', bgColor: '#FFF3E0', label: 'Humedad baja', textColor: '#E65100' },
      { min: 0.0, max: 0.2, scoreMin: 38, scoreMax: 63, color: '#8BC34A', bgColor: '#F1F8E9', label: 'Normal', textColor: '#33691E' },
      { min: 0.2, max: 0.4, scoreMin: 63, scoreMax: 88, color: '#2E7D32', bgColor: '#E8F5E9', label: 'Buena humedad', textColor: '#1B5E20' },
      { min: 0.4, max: Infinity, scoreMin: 88, scoreMax: 100, color: '#1E88E5', bgColor: '#E3F2FD', label: 'Muy húmedo', textColor: '#1565C0' },
    ],
    colormap: [
      { value: -0.5, color: '#8B0000' },
      { value: -0.2, color: '#D2691E' },
      { value: 0.0, color: '#F5F0E8' },
      { value: 0.15, color: '#90C695' },
      { value: 0.3, color: '#2E8B57' },
      { value: 0.45, color: '#1E90FF' },
      { value: 0.5, color: '#00008B' },
    ],
    vmin: -0.5,
    vmax: 0.5,
    stressThreshold: 0.0,
    healthyThreshold: 0.2,
    metricsLabels: { healthy: 'Área con buena humedad', stress: 'Área con déficit' },
  },
  evi: {
    key: 'evi',
    label: 'Vigor vegetal',
    shortLabel: 'EVI',
    tabLabel: 'Vigor',
    unit: '',
    description: 'Densidad y vigor vegetal',
    toScore: (v: number) => Math.round(Math.max(0, Math.min(100, ((v - 0) / (0.8 - 0)) * 100))),
    fromScore: (s: number) => (s / 100) * 0.8,
    ranges: [
      { min: -Infinity, max: 0.2, scoreMin: 0, scoreMax: 25, color: '#D32F2F', bgColor: '#FFEBEE', label: 'Bajo vigor', textColor: '#D32F2F' },
      { min: 0.2, max: 0.4, scoreMin: 25, scoreMax: 50, color: '#FF9800', bgColor: '#FFF3E0', label: 'Moderado', textColor: '#E65100' },
      { min: 0.4, max: 0.6, scoreMin: 50, scoreMax: 75, color: '#8BC34A', bgColor: '#F1F8E9', label: 'Bueno', textColor: '#33691E' },
      { min: 0.6, max: Infinity, scoreMin: 75, scoreMax: 100, color: '#2E7D32', bgColor: '#E8F5E9', label: 'Alto vigor', textColor: '#1B5E20' },
    ],
    colormap: [
      { value: -0.2, color: '#fee08b' },
      { value: 0.2, color: '#fee08b' },
      { value: 0.4, color: '#a6d96a' },
      { value: 0.6, color: '#1a9850' },
      { value: 0.8, color: '#006837' },
    ],
    vmin: -0.2,
    vmax: 0.8,
    stressThreshold: 0.3,
    healthyThreshold: 0.5,
    metricsLabels: { healthy: 'Área buen vigor', stress: 'Área bajo vigor' },
  },
  savi: {
    key: 'savi',
    label: 'Salud ajustada (SAVI)',
    shortLabel: 'SAVI',
    tabLabel: 'SAVI',
    unit: '',
    description: 'Salud ajustada para huertas',
    toScore: (v: number) => Math.round(Math.max(0, Math.min(100, ((v - 0) / (0.8 - 0)) * 100))),
    fromScore: (s: number) => (s / 100) * 0.8,
    ranges: [
      { min: -Infinity, max: 0.2, scoreMin: 0, scoreMax: 25, color: '#D32F2F', bgColor: '#FFEBEE', label: 'Crítico', textColor: '#D32F2F' },
      { min: 0.2, max: 0.4, scoreMin: 25, scoreMax: 50, color: '#FF9800', bgColor: '#FFF3E0', label: 'Bajo', textColor: '#E65100' },
      { min: 0.4, max: 0.6, scoreMin: 50, scoreMax: 75, color: '#8BC34A', bgColor: '#F1F8E9', label: 'Saludable', textColor: '#33691E' },
      { min: 0.6, max: Infinity, scoreMin: 75, scoreMax: 100, color: '#2E7D32', bgColor: '#E8F5E9', label: 'Excelente', textColor: '#1B5E20' },
    ],
    colormap: [
      { value: -0.2, color: '#fee08b' },
      { value: 0.2, color: '#fee08b' },
      { value: 0.4, color: '#a6d96a' },
      { value: 0.6, color: '#1a9850' },
      { value: 0.8, color: '#006837' },
    ],
    vmin: -0.2,
    vmax: 0.8,
    stressThreshold: 0.3,
    healthyThreshold: 0.5,
    metricsLabels: { healthy: 'Área saludable', stress: 'Área en estrés' },
  },
  gndvi: {
    key: 'gndvi',
    label: 'Clorofila (GNDVI)',
    shortLabel: 'Clorofila',
    tabLabel: 'Clorofila',
    unit: '',
    description: 'Sensibilidad a variaciones de clorofila',
    toScore: (v: number) => Math.round(Math.max(0, Math.min(100, ((v - 0) / (0.8 - 0)) * 100))),
    fromScore: (s: number) => (s / 100) * 0.8,
    ranges: [
      { min: -Infinity, max: 0.3, scoreMin: 0, scoreMax: 38, color: '#D32F2F', bgColor: '#FFEBEE', label: 'Bajo', textColor: '#D32F2F' },
      { min: 0.3, max: 0.5, scoreMin: 38, scoreMax: 63, color: '#FF9800', bgColor: '#FFF3E0', label: 'Moderado', textColor: '#E65100' },
      { min: 0.5, max: 0.65, scoreMin: 63, scoreMax: 81, color: '#8BC34A', bgColor: '#F1F8E9', label: 'Bueno', textColor: '#33691E' },
      { min: 0.65, max: Infinity, scoreMin: 81, scoreMax: 100, color: '#2E7D32', bgColor: '#E8F5E9', label: 'Alto', textColor: '#1B5E20' },
    ],
    colormap: [
      { value: -0.2, color: '#d73027' },
      { value: 0.1, color: '#fc8d59' },
      { value: 0.3, color: '#fee08b' },
      { value: 0.5, color: '#a6d96a' },
      { value: 0.7, color: '#1a9850' },
      { value: 0.9, color: '#006837' },
    ],
    vmin: -0.2,
    vmax: 0.9,
    stressThreshold: 0.4,
    healthyThreshold: 0.55,
    metricsLabels: { healthy: 'Área buena clorofila', stress: 'Área baja clorofila' },
  },
  ndre: {
    key: 'ndre',
    label: 'Nitrógeno (NDRE)',
    shortLabel: 'Nitrógeno',
    tabLabel: 'Nitrógeno',
    unit: '',
    description: 'Estado nutricional del cultivo',
    toScore: (v: number) => Math.round(Math.max(0, Math.min(100, ((v - 0) / (0.7 - 0)) * 100))),
    fromScore: (s: number) => (s / 100) * 0.7,
    ranges: [
      { min: -Infinity, max: 0.2, scoreMin: 0, scoreMax: 29, color: '#D32F2F', bgColor: '#FFEBEE', label: 'Deficiencia', textColor: '#D32F2F' },
      { min: 0.2, max: 0.35, scoreMin: 29, scoreMax: 50, color: '#FF9800', bgColor: '#FFF3E0', label: 'Bajo', textColor: '#E65100' },
      { min: 0.35, max: 0.5, scoreMin: 50, scoreMax: 71, color: '#8BC34A', bgColor: '#F1F8E9', label: 'Normal', textColor: '#33691E' },
      { min: 0.5, max: Infinity, scoreMin: 71, scoreMax: 100, color: '#2E7D32', bgColor: '#E8F5E9', label: 'Óptimo', textColor: '#1B5E20' },
    ],
    colormap: [
      { value: -0.2, color: '#d73027' },
      { value: 0.1, color: '#fc8d59' },
      { value: 0.25, color: '#fee08b' },
      { value: 0.4, color: '#78c679' },
      { value: 0.8, color: '#238443' },
    ],
    vmin: -0.2,
    vmax: 0.8,
    stressThreshold: 0.25,
    healthyThreshold: 0.4,
    metricsLabels: { healthy: 'Área buen nitrógeno', stress: 'Área con deficiencia' },
  },
};

// ─── Helpers ─────────────────────────────────────────────────────────────────

/** Get the matching range for a value on a given index */
export function getIndexRange(indexKey: string, value: number | null): IndexRange | null {
  if (value === null) return null;
  const config = INDEX_CONFIG[indexKey];
  if (!config) return null;
  return config.ranges.find(r => value >= r.min && value < r.max) || config.ranges[config.ranges.length - 1];
}

/** Convert a raw index value to a 0–100 score */
export function toScore(indexKey: string, value: number | null): number | null {
  if (value === null) return null;
  const config = INDEX_CONFIG[indexKey];
  if (!config) return null;
  return config.toScore(value);
}

/** Format a score as "76/100" */
export function formatScore(indexKey: string, value: number | null): string {
  const s = toScore(indexKey, value);
  if (s === null) return '—';
  return `${s}/100`;
}

/** Parse hex color to [r, g, b] */
function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace('#', '');
  return [
    parseInt(h.substring(0, 2), 16),
    parseInt(h.substring(2, 4), 16),
    parseInt(h.substring(4, 6), 16),
  ];
}

/** Interpolate between two hex colors */
function interpolateColor(c1: string, c2: string, t: number): string {
  const [r1, g1, b1] = hexToRgb(c1);
  const [r2, g2, b2] = hexToRgb(c2);
  const r = Math.round(r1 + (r2 - r1) * t);
  const g = Math.round(g1 + (g2 - g1) * t);
  const b = Math.round(b1 + (b2 - b1) * t);
  return `rgb(${r},${g},${b})`;
}

/** Get interpolated heatmap color for a pixel value */
export function getHeatmapColor(indexKey: string, value: number | null): string | null {
  if (value === null) return null;
  const config = INDEX_CONFIG[indexKey] || INDEX_CONFIG.ndvi;
  const cmap = config.colormap;
  if (value <= cmap[0].value) return cmap[0].color;
  if (value >= cmap[cmap.length - 1].value) return cmap[cmap.length - 1].color;
  for (let i = 0; i < cmap.length - 1; i++) {
    if (value >= cmap[i].value && value <= cmap[i + 1].value) {
      const t = (value - cmap[i].value) / (cmap[i + 1].value - cmap[i].value);
      return interpolateColor(cmap[i].color, cmap[i + 1].color, t);
    }
  }
  return '#888888';
}

/** Get legend items using score ranges from INDEX_CONFIG */
export function getIndexLegend(indexKey: string): Array<{ color: string; label: string; range: string }> {
  const config = INDEX_CONFIG[indexKey] || INDEX_CONFIG.ndvi;
  return config.ranges.map((r) => {
    let range: string;
    if (r.scoreMin === 0) {
      range = `0–${r.scoreMax}`;
    } else if (r.scoreMax === 100) {
      range = `${r.scoreMin}–100`;
    } else {
      range = `${r.scoreMin}–${r.scoreMax}`;
    }
    return { color: r.color, label: r.label, range };
  });
}

/** Get badge classes (Tailwind-compatible) from index value */
export function getIndexBadge(indexKey: string, value: number | null): { label: string; classes: string } {
  if (value === null) return { label: 'Pendiente', classes: 'bg-muted text-muted-foreground' };
  const range = getIndexRange(indexKey, value);
  if (!range) return { label: 'Pendiente', classes: 'bg-muted text-muted-foreground' };

  // Map range color to semantic classes
  if (range.color === '#2E7D32' || range.color === '#8BC34A') {
    return { label: range.label, classes: 'bg-success/10 text-success' };
  }
  if (range.color === '#FFC107' || range.color === '#FF9800') {
    return { label: range.label, classes: 'bg-accent/10 text-accent' };
  }
  if (range.color === '#D32F2F') {
    return { label: range.label, classes: 'bg-destructive/10 text-destructive' };
  }
  if (range.color === '#1E88E5') {
    return { label: range.label, classes: 'bg-info/10 text-info' };
  }
  return { label: range.label, classes: 'bg-muted text-muted-foreground' };
}

/** Get dot color class for a value */
export function getIndexDotClass(indexKey: string, value: number | null): string {
  if (value === null) return 'bg-muted-foreground';
  const range = getIndexRange(indexKey, value);
  if (!range) return 'bg-muted-foreground';
  if (range.color === '#2E7D32') return 'bg-green-700';
  if (range.color === '#8BC34A') return 'bg-green-500';
  if (range.color === '#FFC107') return 'bg-yellow-400';
  if (range.color === '#FF9800') return 'bg-orange-400';
  if (range.color === '#D32F2F') return 'bg-red-600';
  if (range.color === '#1E88E5') return 'bg-blue-500';
  return 'bg-muted-foreground';
}

/** Get text class for a value */
export function getIndexTextClass(indexKey: string, value: number | null): string {
  if (value === null) return 'text-muted-foreground';
  const range = getIndexRange(indexKey, value);
  if (!range) return 'text-muted-foreground';
  if (range.color === '#2E7D32' || range.color === '#8BC34A') return 'text-success';
  if (range.color === '#FFC107' || range.color === '#FF9800') return 'text-accent';
  if (range.color === '#D32F2F') return 'text-destructive';
  if (range.color === '#1E88E5') return 'text-info';
  return 'text-muted-foreground';
}

/** Get the score-based bar color class */
export function getScoreBarClass(score: number): string {
  if (score < 25) return 'bg-destructive';
  if (score < 50) return 'bg-accent';
  if (score < 75) return 'bg-yellow-400';
  return 'bg-success';
}
