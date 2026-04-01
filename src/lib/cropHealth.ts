// ─── Legacy cropHealth API — now delegates to INDEX_CONFIG ──────────────────
// Kept for backward compatibility with Dashboard and PlotDetail pages.

import { INDEX_CONFIG, getIndexRange, getHeatmapColor, getIndexLegend, getIndexBadge, getIndexDotClass, getIndexTextClass } from '@/config/indexConfig';

export interface CropHealthResult {
  status: string;
  color: string;
  dot: string;
  textClass: string;
  headerMsg: string;
}

export function getCropHealth(ndvi: number | null): CropHealthResult {
  if (ndvi === null) {
    return { status: 'Sin datos', color: 'hsl(var(--muted-foreground))', dot: 'bg-muted-foreground', textClass: 'text-muted-foreground', headerMsg: 'Sin datos de vegetación disponibles.' };
  }
  const range = getIndexRange('ndvi', ndvi);
  return {
    status: range?.label || 'Sin datos',
    color: range?.color || 'hsl(var(--muted-foreground))',
    dot: getIndexDotClass('ndvi', ndvi),
    textClass: getIndexTextClass('ndvi', ndvi),
    headerMsg: ndvi >= 0.65 ? 'Tu campo está en excelente estado.' : ndvi >= 0.5 ? 'Tu campo está en buen estado.' : ndvi >= 0.3 ? 'Tu campo necesita atención.' : ndvi >= 0.2 ? 'Tu campo está en riesgo.' : 'Tu campo está en estado crítico.',
  };
}

export function getCropHealthBadge(ndvi: number | null) {
  return getIndexBadge('ndvi', ndvi);
}

export function getNdmiHealth(value: number | null): CropHealthResult {
  if (value === null) {
    return { status: 'Sin datos', color: 'hsl(var(--muted-foreground))', dot: 'bg-muted-foreground', textClass: 'text-muted-foreground', headerMsg: 'Sin datos de humedad disponibles.' };
  }
  const range = getIndexRange('ndmi', value);
  return {
    status: range?.label || 'Sin datos',
    color: range?.color || 'hsl(var(--muted-foreground))',
    dot: getIndexDotClass('ndmi', value),
    textClass: getIndexTextClass('ndmi', value),
    headerMsg: value >= 0.2 ? 'Buena humedad en la vegetación.' : value >= 0.0 ? 'Humedad adecuada en la vegetación.' : value >= -0.2 ? 'Humedad baja en la vegetación.' : 'Déficit hídrico severo.',
  };
}

export function getNdmiBadge(value: number | null) {
  return getIndexBadge('ndmi', value);
}

export function getEviHealth(value: number | null): CropHealthResult {
  if (value === null) {
    return { status: 'Sin datos', color: 'hsl(var(--muted-foreground))', dot: 'bg-muted-foreground', textClass: 'text-muted-foreground', headerMsg: 'Sin datos de vigor disponibles.' };
  }
  const range = getIndexRange('evi', value);
  return {
    status: range?.label || 'Sin datos',
    color: range?.color || 'hsl(var(--muted-foreground))',
    dot: getIndexDotClass('evi', value),
    textClass: getIndexTextClass('evi', value),
    headerMsg: value > 0.5 ? 'Excelente vigor vegetal.' : value >= 0.3 ? 'Vigor vegetal moderado.' : 'Bajo vigor vegetal.',
  };
}

export function getEviBadge(value: number | null) {
  return getIndexBadge('evi', value);
}

export function getHealthForIndex(indice: string, value: number | null): CropHealthResult {
  switch (indice) {
    case 'ndmi': return getNdmiHealth(value);
    case 'evi': return getEviHealth(value);
    case 'savi': return getEviHealth(value);
    default: return getCropHealth(value);
  }
}

export function getBadgeForIndex(indice: string, value: number | null) {
  return getIndexBadge(indice, value);
}

export function getPixelColor(indice: string, value: number | null): string | null {
  return getHeatmapColor(indice, value);
}

export function getHeatmapLegend(indice: string) {
  return getIndexLegend(indice);
}

export function getStressThreshold(indice: string): number {
  return INDEX_CONFIG[indice]?.stressThreshold ?? 0.3;
}
