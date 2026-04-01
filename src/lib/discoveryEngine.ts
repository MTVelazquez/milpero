// ──────────────────────────────────────────────────────────────
// SmartGrow Discovery Engine — Variable Reward System
// Adds surprise rewards to routine actions (every 5th action).
// Rarity tiers with weighted random distribution.
// ──────────────────────────────────────────────────────────────

import { RARITY, ANIMATION } from '@/lib/tokens';

// ═══ Types ═══

export type Rarity = 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';

export type DiscoveryType = 'tip' | 'fact' | 'bonus_xp' | 'bonus_coins' | 'cosmetic' | 'badge';

export interface Discovery {
  id: string;
  type: DiscoveryType;
  rarity: Rarity;
  title: string;
  description: string;
  reward: { xp?: number; coins?: number; item?: string };
}

export interface AnimationConfig {
  glowColor: string;
  glowIntensity: number;
  sparkles: boolean;
  sparkleCount: number;
  confetti: boolean;
  screenShake: boolean;
  durationMs: number;
  label: string;
}

// ═══ Rarity Distribution ═══
// Common: 60%, Uncommon: 25%, Rare: 10%, Epic: 4%, Legendary: 1%

const RARITY_WEIGHTS: { rarity: Rarity; weight: number }[] = [
  { rarity: 'common', weight: 60 },
  { rarity: 'uncommon', weight: 25 },
  { rarity: 'rare', weight: 10 },
  { rarity: 'epic', weight: 4 },
  { rarity: 'legendary', weight: 1 },
];

// ═══ Discovery Pool (20 sample discoveries) ═══

const DISCOVERY_POOL: Omit<Discovery, 'id'>[] = [
  // ── Tips (common/uncommon) ──
  {
    type: 'tip',
    rarity: 'common',
    title: 'Riego Matutino',
    description: 'Regar temprano reduce la evaporacion hasta un 30%. Tu cultivo aprovecha mas cada gota.',
    reward: { xp: 5 },
  },
  {
    type: 'tip',
    rarity: 'common',
    title: 'Rotacion de Cultivos',
    description: 'Alternar familias de cultivos entre temporadas previene el agotamiento del suelo y reduce plagas.',
    reward: { xp: 5 },
  },
  {
    type: 'tip',
    rarity: 'common',
    title: 'Acolchado Natural',
    description: 'Una capa de paja o hojas secas conserva la humedad del suelo y suprime malezas sin quimicos.',
    reward: { xp: 5 },
  },
  {
    type: 'tip',
    rarity: 'uncommon',
    title: 'Lectura de Hojas',
    description: 'Las hojas amarillentas en los bordes suelen indicar falta de potasio. Observa antes de fertilizar.',
    reward: { xp: 10 },
  },
  {
    type: 'tip',
    rarity: 'uncommon',
    title: 'Compania Benefica',
    description: 'Plantar albahaca junto a tomates repele pulgones y mejora el sabor. La naturaleza tiene sus alianzas.',
    reward: { xp: 10 },
  },

  // ── Facts (common/uncommon/rare) ──
  {
    type: 'fact',
    rarity: 'common',
    title: 'Dato: Fotosintesis',
    description: 'Una sola hoja de maiz puede procesar 300 litros de CO2 durante su ciclo de vida.',
    reward: { xp: 5 },
  },
  {
    type: 'fact',
    rarity: 'common',
    title: 'Dato: Suelo Vivo',
    description: 'Un punado de tierra saludable contiene mas microorganismos que personas en el planeta.',
    reward: { xp: 5 },
  },
  {
    type: 'fact',
    rarity: 'uncommon',
    title: 'Dato: Raices Profundas',
    description: 'Las raices del trigo pueden alcanzar 2 metros de profundidad buscando agua y nutrientes.',
    reward: { xp: 10 },
  },
  {
    type: 'fact',
    rarity: 'rare',
    title: 'Dato: Agricultura Ancestral',
    description: 'Las chinampas aztecas producian hasta 7 cosechas al ano. Tecnologia prehispanica que sigue vigente.',
    reward: { xp: 25, coins: 5 },
  },

  // ── Bonus XP (common/uncommon/rare) ──
  {
    type: 'bonus_xp',
    rarity: 'common',
    title: 'Impulso de Energia',
    description: 'Tu dedicacion ha generado un pulso de energia extra para tu parcela.',
    reward: { xp: 15 },
  },
  {
    type: 'bonus_xp',
    rarity: 'uncommon',
    title: 'Lluvia de Experiencia',
    description: 'Una rafaga de conocimiento agricola te llena de energia renovada.',
    reward: { xp: 30 },
  },
  {
    type: 'bonus_xp',
    rarity: 'rare',
    title: 'Cosecha de Sabiduria',
    description: 'Tu constancia como Guardian ha atraido una cosecha masiva de experiencia.',
    reward: { xp: 75 },
  },
  {
    type: 'bonus_xp',
    rarity: 'epic',
    title: 'Tormenta de XP',
    description: 'Una tormenta de energia recorre tu campo. Todo lo que tocas genera experiencia extra.',
    reward: { xp: 150 },
  },

  // ── Bonus Coins (uncommon/rare/epic) ──
  {
    type: 'bonus_coins',
    rarity: 'uncommon',
    title: 'Monedas Enterradas',
    description: 'Al revisar tu parcela encontraste unas monedas olvidadas bajo la tierra.',
    reward: { coins: 10 },
  },
  {
    type: 'bonus_coins',
    rarity: 'rare',
    title: 'Tesoro del Campo',
    description: 'Un antiguo cofre de semillas contenia monedas de oro. La tierra premia a los pacientes.',
    reward: { coins: 30 },
  },
  {
    type: 'bonus_coins',
    rarity: 'epic',
    title: 'Veta de Oro Agricola',
    description: 'Has descubierto una veta de riqueza oculta. Tu campo florece con abundancia.',
    reward: { coins: 75, xp: 25 },
  },

  // ── Cosmetics (rare/epic/legendary) ──
  {
    type: 'cosmetic',
    rarity: 'rare',
    title: 'Sombrero de Paja Dorado',
    description: 'Un sombrero reluciente para tu Planta Guardiana. Brillante bajo el sol del campo.',
    reward: { item: 'cosmetic_sombrero_dorado', xp: 10 },
  },
  {
    type: 'cosmetic',
    rarity: 'epic',
    title: 'Aura de Florecimiento',
    description: 'Tu Planta Guardiana irradia un aura mistica de flores flotantes. Raro y hermoso.',
    reward: { item: 'cosmetic_aura_flores', xp: 20 },
  },
  {
    type: 'cosmetic',
    rarity: 'legendary',
    title: 'Corona del Guardian Legendario',
    description: 'Solo los mas dedicados guardianes del campo reciben esta corona ancestral.',
    reward: { item: 'cosmetic_corona_legendaria', xp: 50, coins: 50 },
  },

  // ── Badges (epic/legendary) ──
  {
    type: 'badge',
    rarity: 'epic',
    title: 'Insignia: Ojo de Aguila',
    description: 'Tu capacidad de observacion supera a la mayoria. Has detectado lo que otros pasan por alto.',
    reward: { item: 'badge_ojo_aguila', xp: 30 },
  },
];

// ═══ Core Functions ═══

/**
 * Determines whether a discovery should trigger based on action count.
 * Triggers every 5th action (5, 10, 15, 20, ...).
 */
export function shouldTriggerDiscovery(actionCount: number): boolean {
  return actionCount > 0 && actionCount % 5 === 0;
}

/**
 * Rolls a random rarity based on the weighted distribution.
 * Higher user levels slightly boost the chance of rarer discoveries.
 */
function rollRarity(userLevel: number): Rarity {
  // Level bonus: each level above 1 adds 0.5% to rare+ chances
  const levelBonus = Math.max(0, (userLevel - 1) * 0.5);

  const adjusted = RARITY_WEIGHTS.map((entry) => {
    if (entry.rarity === 'common') {
      return { ...entry, weight: Math.max(40, entry.weight - levelBonus * 4) };
    }
    if (entry.rarity === 'uncommon') {
      return { ...entry, weight: entry.weight + levelBonus };
    }
    if (entry.rarity === 'rare') {
      return { ...entry, weight: entry.weight + levelBonus };
    }
    if (entry.rarity === 'epic') {
      return { ...entry, weight: entry.weight + levelBonus };
    }
    if (entry.rarity === 'legendary') {
      return { ...entry, weight: entry.weight + levelBonus };
    }
    return entry;
  });

  const totalWeight = adjusted.reduce((sum, e) => sum + e.weight, 0);
  const roll = Math.random() * totalWeight;

  let cumulative = 0;
  for (const entry of adjusted) {
    cumulative += entry.weight;
    if (roll <= cumulative) return entry.rarity;
  }
  return 'common';
}

/**
 * Rolls a discovery based on user level and action context.
 * Returns null if no matching discovery is available.
 */
export function rollDiscovery(userLevel: number, context: string): Discovery | null {
  const rarity = rollRarity(userLevel);

  // Filter pool by rarity
  const candidates = DISCOVERY_POOL.filter((d) => d.rarity === rarity);
  if (candidates.length === 0) return null;

  // Pick a random candidate
  const pick = candidates[Math.floor(Math.random() * candidates.length)];

  return {
    ...pick,
    id: `discovery_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
  };
}

/**
 * Returns animation configuration based on rarity tier.
 * Maps rarity -> RARITY token colors from the design system.
 */
export function getDiscoveryAnimation(rarity: Rarity): AnimationConfig {
  switch (rarity) {
    case 'common':
      return {
        glowColor: RARITY.common,
        glowIntensity: 0.3,
        sparkles: false,
        sparkleCount: 0,
        confetti: false,
        screenShake: false,
        durationMs: ANIMATION.normal,
        label: 'Comun',
      };
    case 'uncommon':
      return {
        glowColor: RARITY.uncommon,
        glowIntensity: 0.5,
        sparkles: true,
        sparkleCount: 6,
        confetti: false,
        screenShake: false,
        durationMs: ANIMATION.normal,
        label: 'Poco Comun',
      };
    case 'rare':
      return {
        glowColor: RARITY.rare,
        glowIntensity: 0.7,
        sparkles: true,
        sparkleCount: 12,
        confetti: false,
        screenShake: false,
        durationMs: ANIMATION.celebration,
        label: 'Raro',
      };
    case 'epic':
      return {
        glowColor: RARITY.epic,
        glowIntensity: 0.85,
        sparkles: true,
        sparkleCount: 18,
        confetti: true,
        screenShake: false,
        durationMs: ANIMATION.celebration,
        label: 'Epico',
      };
    case 'legendary':
      return {
        glowColor: RARITY.legendary,
        glowIntensity: 1.0,
        sparkles: true,
        sparkleCount: 30,
        confetti: true,
        screenShake: true,
        durationMs: ANIMATION.celebration * 1.5,
        label: 'Legendario',
      };
  }
}

// ═══ Helpers ═══

/** Returns the full discovery pool (for testing/seeding). */
export function getDiscoveryPool(): Omit<Discovery, 'id'>[] {
  return [...DISCOVERY_POOL];
}

/** Returns rarity distribution weights (for UI display). */
export function getRarityWeights(): { rarity: Rarity; weight: number }[] {
  return [...RARITY_WEIGHTS];
}

/** Maps a discovery type to a display-friendly emoji. */
export function getDiscoveryTypeIcon(type: DiscoveryType): string {
  switch (type) {
    case 'tip': return '💡';
    case 'fact': return '📖';
    case 'bonus_xp': return '⚡';
    case 'bonus_coins': return '🪙';
    case 'cosmetic': return '🎨';
    case 'badge': return '🏅';
  }
}
