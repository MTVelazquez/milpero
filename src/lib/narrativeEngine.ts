import {
  HEALTH_NARRATIVES,
  STREAK_NARRATIVES,
  NDVI_CHANGE_NARRATIVES,
  GREETING_NARRATIVES,
  COMPANION_MESSAGES,
  ALERT_NARRATIVES,
  TASK_NARRATIVES,
  LEVEL_UP_NARRATIVES,
} from './narrativeTemplates';

// ═══ Narrative Engine — Pure Functions ═══
// Transforms raw data into narrative text in Spanish

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function interpolate(template: string, vars: Record<string, string | number>): string {
  let result = template;
  for (const [key, value] of Object.entries(vars)) {
    result = result.replace(new RegExp(`\\{${key}\\}`, 'g'), String(value));
  }
  return result;
}

/** Get health narrative based on NDVI value */
export function getHealthNarrative(ndvi: number, parcelaName: string): string {
  let category: keyof typeof HEALTH_NARRATIVES;
  if (ndvi >= 0.7) category = 'excellent';
  else if (ndvi >= 0.55) category = 'good';
  else if (ndvi >= 0.4) category = 'moderate';
  else if (ndvi >= 0.25) category = 'poor';
  else category = 'critical';

  return interpolate(pick(HEALTH_NARRATIVES[category]), { name: parcelaName });
}

/** Get health severity for UI coloring */
export function getHealthSeverity(ndvi: number): 'excellent' | 'good' | 'moderate' | 'poor' | 'critical' {
  if (ndvi >= 0.7) return 'excellent';
  if (ndvi >= 0.55) return 'good';
  if (ndvi >= 0.4) return 'moderate';
  if (ndvi >= 0.25) return 'poor';
  return 'critical';
}

/** Get streak narrative */
export function getStreakNarrative(days: number, wasBroken?: boolean): string {
  if (wasBroken) return STREAK_NARRATIVES.broken;
  if (days <= 1) return STREAK_NARRATIVES.start;
  if (days < 7) return interpolate(STREAK_NARRATIVES.building, { days });
  if (days < 30) return interpolate(STREAK_NARRATIVES.strong, { days });
  return interpolate(STREAK_NARRATIVES.epic, { days });
}

/** Get NDVI change narrative */
export function getNDVIChangeNarrative(
  oldNDVI: number,
  newNDVI: number,
  parcelaName: string
): string {
  const diff = newNDVI - oldNDVI;
  if (Math.abs(diff) < 0.03) {
    return interpolate(pick(NDVI_CHANGE_NARRATIVES.stable as unknown as string[]) || NDVI_CHANGE_NARRATIVES.stable, {
      name: parcelaName,
      value: newNDVI.toFixed(2),
    });
  }
  if (diff > 0) {
    return interpolate(NDVI_CHANGE_NARRATIVES.improved, {
      name: parcelaName,
      old: oldNDVI.toFixed(2),
      new: newNDVI.toFixed(2),
    });
  }
  return interpolate(NDVI_CHANGE_NARRATIVES.declined, {
    name: parcelaName,
    old: oldNDVI.toFixed(2),
    new: newNDVI.toFixed(2),
  });
}

/** Get time-appropriate greeting */
export function getGreeting(): string {
  const h = new Date().getHours();
  if (h < 12) return pick(GREETING_NARRATIVES.morning);
  if (h < 18) return pick(GREETING_NARRATIVES.afternoon);
  return pick(GREETING_NARRATIVES.evening);
}

/** Get a random companion idle message */
export function getCompanionMessage(): string {
  return pick(COMPANION_MESSAGES.idle);
}

/** Contextual companion message selection */
export interface CompanionContext {
  racha: number;
  alertasActivas: number;
  misionesCompletadas: number;
  misionesTotal: number;
  healthLow: boolean;
  recentLevelUp: boolean;
}

export function getContextualCompanionMessage(ctx: CompanionContext): { message: string; action?: { label: string; path: string } } {
  // Priority-based selection
  if (ctx.recentLevelUp && COMPANION_MESSAGES.level_up_recent) {
    return { message: pick(COMPANION_MESSAGES.level_up_recent as string[]), action: { label: 'Ver logros', path: '/logros' } };
  }
  if (ctx.alertasActivas > 0 && COMPANION_MESSAGES.new_alerts) {
    return {
      message: interpolate(pick(COMPANION_MESSAGES.new_alerts as string[]), { count: ctx.alertasActivas }),
      action: { label: 'Ver alertas', path: '/alerts' },
    };
  }
  if (ctx.misionesTotal > 0 && ctx.misionesCompletadas >= ctx.misionesTotal && COMPANION_MESSAGES.missions_all_done) {
    return { message: pick(COMPANION_MESSAGES.missions_all_done as string[]), action: { label: 'Ver logros', path: '/logros' } };
  }
  if (ctx.misionesTotal > 0 && ctx.misionesTotal - ctx.misionesCompletadas === 1 && COMPANION_MESSAGES.missions_almost_done) {
    return {
      message: interpolate(pick(COMPANION_MESSAGES.missions_almost_done as string[]), { remaining: 1 }),
      action: { label: 'Ver misiones', path: '/dashboard' },
    };
  }
  if (ctx.healthLow && COMPANION_MESSAGES.low_health) {
    return { message: pick(COMPANION_MESSAGES.low_health as string[]), action: { label: 'Ver parcelas', path: '/plots' } };
  }
  if (ctx.racha === 0 && COMPANION_MESSAGES.no_streak) {
    return { message: pick(COMPANION_MESSAGES.no_streak as string[]) };
  }
  if (ctx.racha >= 7 && COMPANION_MESSAGES.long_streak) {
    return { message: interpolate(pick(COMPANION_MESSAGES.long_streak as string[]), { days: ctx.racha }) };
  }
  return { message: getCompanionMessage() };
}

/** Get alert narrative */
export function getAlertNarrative(
  severidad: string,
  titulo: string,
  parcelaName: string,
  resolved?: boolean
): string {
  if (resolved) {
    return interpolate(ALERT_NARRATIVES.resolved, { parcela: parcelaName, titulo });
  }
  if (severidad === 'alta' || severidad === 'critica') {
    return interpolate(ALERT_NARRATIVES.new_high, { parcela: parcelaName, titulo });
  }
  if (severidad === 'media') {
    return interpolate(ALERT_NARRATIVES.new_medium, { parcela: parcelaName, titulo });
  }
  return interpolate(ALERT_NARRATIVES.new_low, { parcela: parcelaName, titulo });
}

/** Get task completion narrative */
export function getTaskNarrative(titulo: string, xp: number): string {
  return interpolate(TASK_NARRATIVES.completed, { titulo, xp });
}

/** Get level up narrative */
export function getLevelUpNarrative(nivel: number, nombre: string): string {
  const specific = LEVEL_UP_NARRATIVES[nivel as keyof typeof LEVEL_UP_NARRATIVES];
  if (typeof specific === 'string') return specific;
  return interpolate(LEVEL_UP_NARRATIVES.generic, { nivel, nombre });
}
