import type { NivelInfo, XPSource, RuletaPremio } from '@/types/gamificacion';

// ═══ Level Thresholds ═══
export const NIVELES: NivelInfo[] = [
  { nivel: 1, nombre: 'Novato', xpMinimo: 0, xpMaximo: 499 },
  { nivel: 2, nombre: 'Aprendiz', xpMinimo: 500, xpMaximo: 1499 },
  { nivel: 3, nombre: 'Agricultor', xpMinimo: 1500, xpMaximo: 3999 },
  { nivel: 4, nombre: 'Experto', xpMinimo: 4000, xpMaximo: 9999 },
  { nivel: 5, nombre: 'Maestro', xpMinimo: 10000, xpMaximo: Infinity },
];

// ═══ XP Amounts per Action ═══
export const XP_AMOUNTS: Record<XPSource, number> = {
  login_diario: 5,
  visitar_parcela: 5,
  completar_tarea: 20,
  resolver_alerta: 15,
  crear_parcela: 50,
  generar_memoria: 30,
  compartir_vista: 25,
  completar_mision: 0,
  minijuego_riego: 75,
  minijuego_plaga: 60,
  minijuego_diagnostico: 50,
  minijuego_fertilizacion: 65,
  minijuego_trivia: 15,
  ruleta: 0,
};

// ═══ Coin Amounts per Action ═══
export const COIN_AMOUNTS: Partial<Record<XPSource, number>> = {
  minijuego_riego: 15,
  minijuego_plaga: 12,
  minijuego_diagnostico: 10,
  minijuego_fertilizacion: 13,
  minijuego_trivia: 3,
  completar_mision: 5,
};

// ═══ Ruleta Premios Pool ═══
export const RULETA_PREMIOS: RuletaPremio[] = [
  { tipo: 'xp', valor: 25, label: '25 XP', color: '#4caf50', icono: '⚡' },
  { tipo: 'monedas', valor: 10, label: '10 🪙', color: '#ffc107', icono: '🪙' },
  { tipo: 'xp', valor: 50, label: '50 XP', color: '#2e7d32', icono: '⚡' },
  { tipo: 'corazon', valor: 1, label: '+1 ❤️', color: '#e53935', icono: '❤️' },
  { tipo: 'monedas', valor: 25, label: '25 🪙', color: '#ff8f00', icono: '🪙' },
  { tipo: 'escudo', valor: 24, label: 'Escudo 24h', color: '#1565c0', icono: '🛡️' },
  { tipo: 'xp', valor: 100, label: '100 XP!', color: '#9c27b0', icono: '🌟' },
  { tipo: 'monedas', valor: 50, label: '50 🪙!', color: '#e65100', icono: '💰' },
];

// ═══ Mini-game XP scaling ═══
export function getMiniGameReward(baseXP: number, score: number): { xp: number; monedas: number } {
  const multiplier = Math.max(0.3, score / 100);
  const xp = Math.round(baseXP * multiplier);
  const monedas = Math.round((baseXP * 0.2) * multiplier);
  return { xp, monedas };
}

// ═══ Helpers ═══

export function getNivelForXP(xp: number): NivelInfo {
  for (let i = NIVELES.length - 1; i >= 0; i--) {
    if (xp >= NIVELES[i].xpMinimo) return NIVELES[i];
  }
  return NIVELES[0];
}

export function getXPProgress(xp: number): number {
  const nivel = getNivelForXP(xp);
  if (nivel.xpMaximo === Infinity) return 1;
  const range = nivel.xpMaximo - nivel.xpMinimo + 1;
  const progress = xp - nivel.xpMinimo;
  return Math.min(progress / range, 1);
}

export function getXPToNextLevel(xp: number): number {
  const nivel = getNivelForXP(xp);
  if (nivel.xpMaximo === Infinity) return 0;
  return nivel.xpMaximo + 1 - xp;
}

export function getNextNivel(xp: number): NivelInfo | null {
  const current = getNivelForXP(xp);
  const next = NIVELES.find((n) => n.nivel === current.nivel + 1);
  return next ?? null;
}

export function checkLevelUp(oldXP: number, newXP: number): NivelInfo | null {
  const oldLevel = getNivelForXP(oldXP);
  const newLevel = getNivelForXP(newXP);
  if (newLevel.nivel > oldLevel.nivel) return newLevel;
  return null;
}

export function formatXP(xp: number): string {
  if (xp >= 10000) return `${(xp / 1000).toFixed(1)}k`;
  return xp.toLocaleString();
}
