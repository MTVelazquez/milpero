// ──────────────────────────────────────────────────────────────
// SmartGrow League Engine — Matchmaking & Tier Progression
// 10 agricultural league tiers, weekly cohort-based competition
// ──────────────────────────────────────────────────────────────

import { BRAND } from '@/lib/tokens';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface LeagueTier {
  id: string;
  name: string;
  icon: string;
  minTrophies: number;
  color: string;
  shadowColor: string;
}

export interface LeagueMember {
  userId: string;
  displayName: string;
  avatarUrl?: string;
  xpThisWeek: number;
  trophies: number;
  tier: string;
  activityScore: number;
}

export interface LeagueCohort {
  id: string;
  tier: string;
  members: LeagueMember[];
  weekStart: string;
  weekEnd: string;
}

export interface WeeklyReward {
  xp: number;
  coins: number;
  trophies: number;
}

// ---------------------------------------------------------------------------
// League Tiers (lowest to highest)
// ---------------------------------------------------------------------------

export const LEAGUE_TIERS: LeagueTier[] = [
  { id: 'semilla',   name: 'Semilla',   icon: '\u{1F331}', minTrophies: 0,    color: '#8BC34A', shadowColor: '#689F38' },
  { id: 'brote',     name: 'Brote',     icon: '\u{1F33F}', minTrophies: 100,  color: '#66BB6A', shadowColor: '#388E3C' },
  { id: 'tallo',     name: 'Tallo',     icon: '\u{1F33E}', minTrophies: 250,  color: BRAND.green,  shadowColor: '#45A700' },
  { id: 'flor',      name: 'Flor',      icon: '\u{1F338}', minTrophies: 500,  color: BRAND.pink,   shadowColor: '#D46AAE' },
  { id: 'fruto',     name: 'Fruto',     icon: '\u{1F34A}', minTrophies: 800,  color: BRAND.orange, shadowColor: '#D47E00' },
  { id: 'cosecha',   name: 'Cosecha',   icon: '\u{1F33D}', minTrophies: 1200, color: BRAND.gold,   shadowColor: '#D4A800' },
  { id: 'guardian',  name: 'Guardi\u00e1n', icon: '\u{1F6E1}\uFE0F', minTrophies: 1800, color: BRAND.blue,   shadowColor: '#1390C8' },
  { id: 'maestro',   name: 'Maestro',   icon: '\u2B50',    minTrophies: 2500, color: BRAND.purple, shadowColor: '#8B3FD4' },
  { id: 'leyenda',   name: 'Leyenda',   icon: '\u{1F451}', minTrophies: 3500, color: '#FFD700',    shadowColor: '#C8A600' },
  { id: 'titan',     name: 'Tit\u00e1n',icon: '\u{1F3C6}', minTrophies: 5000, color: '#FF6B35',    shadowColor: '#D45A2B' },
];

// ---------------------------------------------------------------------------
// Cohort Configuration
// ---------------------------------------------------------------------------

const COHORT_SIZE = 30;
const PROMOTION_ZONE = 5;
const DEMOTION_ZONE = 5;

// ---------------------------------------------------------------------------
// Tier Helpers
// ---------------------------------------------------------------------------

/** Get the tier object for a given trophy count */
export function getTierByTrophies(trophies: number): LeagueTier {
  // Walk backwards to find the highest tier the user qualifies for
  for (let i = LEAGUE_TIERS.length - 1; i >= 0; i--) {
    if (trophies >= LEAGUE_TIERS[i].minTrophies) {
      return LEAGUE_TIERS[i];
    }
  }
  return LEAGUE_TIERS[0];
}

/** Get a tier by its id */
export function getTierById(tierId: string): LeagueTier | undefined {
  return LEAGUE_TIERS.find((t) => t.id === tierId);
}

/** Get the next tier above the current one, or null if at max */
export function getNextTier(currentTierId: string): LeagueTier | null {
  const idx = LEAGUE_TIERS.findIndex((t) => t.id === currentTierId);
  if (idx < 0 || idx >= LEAGUE_TIERS.length - 1) return null;
  return LEAGUE_TIERS[idx + 1];
}

/** Get the previous tier below the current one, or null if at min */
export function getPreviousTier(currentTierId: string): LeagueTier | null {
  const idx = LEAGUE_TIERS.findIndex((t) => t.id === currentTierId);
  if (idx <= 0) return null;
  return LEAGUE_TIERS[idx - 1];
}

/** Get zero-based index of a tier (useful for comparisons) */
export function getTierIndex(tierId: string): number {
  return LEAGUE_TIERS.findIndex((t) => t.id === tierId);
}

// ---------------------------------------------------------------------------
// Week Boundaries
// ---------------------------------------------------------------------------

/** Get ISO date strings for the Monday-Sunday window containing `date` */
export function getWeekBounds(date: Date = new Date()): { weekStart: string; weekEnd: string } {
  const d = new Date(date);
  const day = d.getDay(); // 0=Sun .. 6=Sat
  const diffToMonday = day === 0 ? -6 : 1 - day;
  const monday = new Date(d);
  monday.setDate(d.getDate() + diffToMonday);
  monday.setHours(0, 0, 0, 0);

  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);
  sunday.setHours(23, 59, 59, 999);

  return {
    weekStart: monday.toISOString(),
    weekEnd: sunday.toISOString(),
  };
}

// ---------------------------------------------------------------------------
// Cohort Assignment
// ---------------------------------------------------------------------------

/**
 * Assign a user to a weekly cohort.
 *
 * Matchmaking is activity-based: users with similar `activityScore` are
 * grouped together so competition feels fair (Duolingo's approach).
 *
 * In a full backend implementation this would query Supabase and create /
 * join a cohort row. Here we expose the pure logic so it can be called
 * from an edge function or used client-side with pre-fetched data.
 */
export function assignToCohort(
  userId: string,
  activityScore: number,
  tier: string,
  existingCohorts: LeagueCohort[],
): LeagueCohort {
  const { weekStart, weekEnd } = getWeekBounds();

  // Look for an open cohort in the same tier with a similar activity range
  const ACTIVITY_WINDOW = 50; // score +-50 considered "similar"
  const candidate = existingCohorts.find(
    (c) =>
      c.tier === tier &&
      c.weekStart === weekStart &&
      c.members.length < COHORT_SIZE &&
      c.members.some(
        (m) => Math.abs(m.activityScore - activityScore) <= ACTIVITY_WINDOW,
      ),
  );

  if (candidate) {
    // User joins an existing cohort
    const alreadyIn = candidate.members.some((m) => m.userId === userId);
    if (!alreadyIn) {
      candidate.members.push({
        userId,
        displayName: '',
        xpThisWeek: 0,
        trophies: 0,
        tier,
        activityScore,
      });
    }
    return candidate;
  }

  // No suitable cohort — create a new one
  const newCohort: LeagueCohort = {
    id: `${tier}-${weekStart}-${crypto.randomUUID?.() ?? Date.now()}`,
    tier,
    members: [
      {
        userId,
        displayName: '',
        xpThisWeek: 0,
        trophies: 0,
        tier,
        activityScore,
      },
    ],
    weekStart,
    weekEnd,
  };
  return newCohort;
}

// ---------------------------------------------------------------------------
// Promotion / Demotion Zones
// ---------------------------------------------------------------------------

/** Sort members by XP descending (for display & zone calculation) */
export function sortCohortMembers(cohort: LeagueCohort): LeagueMember[] {
  return [...cohort.members].sort((a, b) => b.xpThisWeek - a.xpThisWeek);
}

/** Top N members who will be promoted to the next tier */
export function getPromotionZone(cohort: LeagueCohort): LeagueMember[] {
  const sorted = sortCohortMembers(cohort);
  return sorted.slice(0, PROMOTION_ZONE);
}

/** Bottom N members who will be demoted to the previous tier */
export function getDemotionZone(cohort: LeagueCohort): LeagueMember[] {
  const sorted = sortCohortMembers(cohort);
  // Only demote if not already in the lowest tier
  if (cohort.tier === LEAGUE_TIERS[0].id) return [];
  return sorted.slice(-DEMOTION_ZONE);
}

/** Members who stay in the current tier (the safe middle) */
export function getSafeZone(cohort: LeagueCohort): LeagueMember[] {
  const sorted = sortCohortMembers(cohort);
  const hasDemotion = cohort.tier !== LEAGUE_TIERS[0].id;
  return sorted.slice(PROMOTION_ZONE, hasDemotion ? -DEMOTION_ZONE : undefined);
}

/** Determine a member's zone within their cohort */
export type ZoneType = 'promotion' | 'safe' | 'demotion';
export function getMemberZone(cohort: LeagueCohort, userId: string): ZoneType {
  const sorted = sortCohortMembers(cohort);
  const idx = sorted.findIndex((m) => m.userId === userId);
  if (idx < 0) return 'safe';
  if (idx < PROMOTION_ZONE) return 'promotion';
  const hasDemotion = cohort.tier !== LEAGUE_TIERS[0].id;
  if (hasDemotion && idx >= sorted.length - DEMOTION_ZONE) return 'demotion';
  return 'safe';
}

// ---------------------------------------------------------------------------
// Weekly Rewards
// ---------------------------------------------------------------------------

/** Reward multiplier per tier index (higher tiers earn more) */
function tierMultiplier(tierIdOrIndex: string | number): number {
  const idx = typeof tierIdOrIndex === 'number' ? tierIdOrIndex : getTierIndex(tierIdOrIndex);
  return 1 + idx * 0.25; // Semilla=1x, Titan=3.25x
}

/**
 * Calculate weekly rewards based on finishing position and tier.
 *
 * Position 1 gets the best reward; rewards scale down smoothly.
 * Higher tiers multiply all rewards.
 */
export function getWeeklyRewards(position: number, tier: string): WeeklyReward {
  const mult = tierMultiplier(tier);

  // Base rewards by position (1-indexed)
  let baseXp: number;
  let baseCoins: number;
  let baseTrophies: number;

  if (position === 1) {
    baseXp = 200;
    baseCoins = 100;
    baseTrophies = 40;
  } else if (position === 2) {
    baseXp = 150;
    baseCoins = 75;
    baseTrophies = 30;
  } else if (position === 3) {
    baseXp = 120;
    baseCoins = 50;
    baseTrophies = 25;
  } else if (position <= PROMOTION_ZONE) {
    baseXp = 100;
    baseCoins = 40;
    baseTrophies = 20;
  } else if (position <= COHORT_SIZE - DEMOTION_ZONE) {
    // Safe zone — modest participation reward
    baseXp = 50;
    baseCoins = 20;
    baseTrophies = 10;
  } else {
    // Demotion zone — minimal consolation
    baseXp = 20;
    baseCoins = 5;
    baseTrophies = -10; // lose trophies
  }

  return {
    xp: Math.round(baseXp * mult),
    coins: Math.round(baseCoins * mult),
    trophies: Math.round(baseTrophies * mult),
  };
}

// ---------------------------------------------------------------------------
// Progress Toward Next Tier
// ---------------------------------------------------------------------------

export interface TierProgress {
  current: LeagueTier;
  next: LeagueTier | null;
  trophies: number;
  /** 0..1 progress fraction toward next tier */
  progress: number;
  /** Trophies remaining to reach next tier */
  remaining: number;
}

export function getTierProgress(trophies: number): TierProgress {
  const current = getTierByTrophies(trophies);
  const next = getNextTier(current.id);

  if (!next) {
    return { current, next: null, trophies, progress: 1, remaining: 0 };
  }

  const range = next.minTrophies - current.minTrophies;
  const earned = trophies - current.minTrophies;
  const progress = Math.min(1, Math.max(0, earned / range));
  const remaining = Math.max(0, next.minTrophies - trophies);

  return { current, next, trophies, progress, remaining };
}
