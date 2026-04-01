export type PlanKey = 'comunidad' | 'basico' | 'pro' | 'cooperativa';

export interface PlanLimits {
  label: string;
  parcelas: number;
  indices: string[];
  frecuencia_dias: number;
  alertas: boolean;
  historial_meses: number;
  exportar: boolean;
  asistente: boolean;
  gamificacion: boolean;
  leaderboard: boolean;
}

export const PLAN_LIMITS: Record<PlanKey, PlanLimits> = {
  comunidad: {
    label: "Comunidad",
    parcelas: 1,
    indices: ["ndvi"],
    frecuencia_dias: 30,
    alertas: false,
    historial_meses: 1,
    exportar: false,
    asistente: false,
    gamificacion: false,
    leaderboard: false,
  },
  basico: {
    label: "Básico",
    parcelas: 5,
    indices: ["ndvi", "ndwi", "evi"],
    frecuencia_dias: 7,
    alertas: true,
    historial_meses: 6,
    exportar: true,
    asistente: false,
    gamificacion: true,
    leaderboard: false,
  },
  pro: {
    label: "Pro",
    parcelas: 20,
    indices: ["ndvi", "ndwi", "evi", "savi"],
    frecuencia_dias: 5,
    alertas: true,
    historial_meses: 24,
    exportar: true,
    asistente: true,
    gamificacion: true,
    leaderboard: false,
  },
  cooperativa: {
    label: "Cooperativa",
    parcelas: 100,
    indices: ["ndvi", "ndwi", "evi", "savi"],
    frecuencia_dias: 5,
    alertas: true,
    historial_meses: 24,
    exportar: true,
    asistente: true,
    gamificacion: true,
    leaderboard: true,
  },
};

export function getPlanLimits(plan: string): PlanLimits {
  return PLAN_LIMITS[plan as PlanKey] || PLAN_LIMITS.comunidad;
}

export function canAddParcela(plan: string, currentCount: number): boolean {
  const limits = getPlanLimits(plan);
  return currentCount < limits.parcelas;
}

export function canAccessIndex(plan: string, index: string): boolean {
  return getPlanLimits(plan).indices.includes(index.toLowerCase());
}

export function canExport(plan: string): boolean {
  return getPlanLimits(plan).exportar;
}

export function canUseAssistant(plan: string): boolean {
  return getPlanLimits(plan).asistente;
}

export function canUseAlerts(plan: string): boolean {
  return getPlanLimits(plan).alertas;
}

export function canUseGamificacion(plan: string): boolean {
  return getPlanLimits(plan).gamificacion;
}

export function canUseLeaderboard(plan: string): boolean {
  return getPlanLimits(plan).leaderboard;
}

/** Items in sidebar that are locked per plan */
export function getLockedSidebarItems(plan: string): string[] {
  const limits = getPlanLimits(plan);
  const locked: string[] = [];
  if (!limits.alertas) locked.push('/alerts');
  if (!limits.exportar) locked.push('/finances');
  if (!limits.asistente) locked.push('/campo-ai');
  // Automations locked for comunidad
  if (plan === 'comunidad') locked.push('/automations');
  if (!limits.gamificacion) locked.push('/logros');
  if (!limits.leaderboard) locked.push('/leaderboard');
  return locked;
}
