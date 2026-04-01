import type { PlantaEmocion } from '@/types/gamificacion';

export interface PlantaContext {
  corazones: number;
  corazonesMax: number;
  alertasActivas: number;
  rachaDias: number;
  misionesCompletas: number;
  misionesTotal: number;
  horaDelDia: number;
  recentLevelUp: boolean;
  recentXP: boolean;
}

export function getPlantaEmocion(ctx: PlantaContext): PlantaEmocion {
  // Priority-based emotion selection
  if (ctx.recentLevelUp) return 'celebrando';
  if (ctx.corazones === 0) return 'triste';
  if (ctx.recentXP) return 'emocionada';
  if (ctx.horaDelDia >= 22 || ctx.horaDelDia < 6) return 'dormida';
  if (ctx.alertasActivas >= 3) return 'preocupada';
  if (ctx.corazones <= 2 && ctx.alertasActivas > 0) return 'preocupada';
  if (ctx.rachaDias >= 7 && ctx.corazones >= 4) return 'emocionada';
  if (ctx.misionesTotal > 0 && ctx.misionesCompletas >= ctx.misionesTotal) return 'feliz';
  if (ctx.corazones >= 4) return 'feliz';
  return 'neutral';
}

/** Get the plant growth stage (1-5) based on level */
export function getPlantaStage(nivel: number): number {
  return Math.min(5, Math.max(1, nivel));
}

/** Get speech bubble message based on emotion */
export function getPlantaSpeech(emotion: PlantaEmocion, corazones: number): string {
  switch (emotion) {
    case 'celebrando': return '🎉 Subimos de nivel!';
    case 'triste': return '💔 Me siento debil... resuelve alertas';
    case 'emocionada': return '✨ Estoy creciendo fuerte!';
    case 'dormida': return '💤 Zzz...';
    case 'preocupada': return '😟 Hay alertas pendientes...';
    case 'feliz': return corazones >= 5 ? '🌟 Dia perfecto!' : '😊 Todo bien!';
    default: return '🌱 Hola!';
  }
}
