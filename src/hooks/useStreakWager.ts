import { useState, useCallback, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useEconomia } from '@/hooks/useEconomia';

// ──────────────────────────────────────────────────────────────
// Streak Wager — bet coins on maintaining your streak
//
// Rules:
//   - Bet 10, 25, or 50 coins
//   - Maintain streak for 7 consecutive days to win 2x back
//   - If streak breaks during the wager period, coins are lost
//   - Only 1 active wager at a time
// ──────────────────────────────────────────────────────────────

export interface StreakWager {
  /** Amount of coins wagered */
  amount: number;
  /** ISO date string when the wager was placed */
  startDate: string;
  /** Number of days remaining (counts down from 7) */
  daysRemaining: number;
  /** The streak count when the wager was placed (used for validation) */
  startStreak: number;
}

export type WagerResult = 'won' | 'lost' | 'active' | null;

const STORAGE_KEY = 'sg_streak_wager';
const WAGER_DURATION = 7;
const VALID_AMOUNTS = [10, 25, 50] as const;
export type WagerAmount = (typeof VALID_AMOUNTS)[number];

function loadWager(userId: string): StreakWager | null {
  try {
    const raw = localStorage.getItem(`${STORAGE_KEY}_${userId}`);
    if (raw) return JSON.parse(raw);
  } catch { /* ignore */ }
  return null;
}

function saveWager(userId: string, wager: StreakWager | null) {
  try {
    if (wager) {
      localStorage.setItem(`${STORAGE_KEY}_${userId}`, JSON.stringify(wager));
    } else {
      localStorage.removeItem(`${STORAGE_KEY}_${userId}`);
    }
  } catch { /* ignore */ }
}

function daysBetween(a: string, b: string): number {
  const da = new Date(a);
  const db = new Date(b);
  return Math.floor((db.getTime() - da.getTime()) / (1000 * 60 * 60 * 24));
}

export function useStreakWager() {
  const { user } = useAuth();
  const { spendMonedas, gainMonedas, economia } = useEconomia();
  const [activeWager, setActiveWager] = useState<StreakWager | null>(() =>
    user ? loadWager(user.id) : null
  );

  // Recalculate daysRemaining on load
  useEffect(() => {
    if (!user || !activeWager) return;
    const today = new Date().toISOString().split('T')[0];
    const elapsed = daysBetween(activeWager.startDate, today);
    const remaining = Math.max(0, WAGER_DURATION - elapsed);

    if (remaining !== activeWager.daysRemaining) {
      const updated = { ...activeWager, daysRemaining: remaining };
      setActiveWager(updated);
      saveWager(user.id, updated);
    }
  }, [user]); // eslint-disable-line react-hooks/exhaustive-deps

  // Persist wager changes
  useEffect(() => {
    if (user) saveWager(user.id, activeWager);
  }, [activeWager, user]);

  /**
   * Place a new wager. Deducts coins immediately.
   * @param amount — must be 10, 25, or 50
   * @param currentStreak — the user's current streak count
   * @returns true if wager was placed successfully
   */
  const placeWager = useCallback(async (amount: WagerAmount, currentStreak: number): Promise<boolean> => {
    if (activeWager) return false; // already have an active wager
    if (!VALID_AMOUNTS.includes(amount)) return false;
    if (!economia || economia.monedas < amount) return false;
    if (currentStreak <= 0) return false; // need an active streak to wager

    const result = await spendMonedas.mutateAsync(amount);
    if (!result) return false;

    const today = new Date().toISOString().split('T')[0];
    const wager: StreakWager = {
      amount,
      startDate: today,
      daysRemaining: WAGER_DURATION,
      startStreak: currentStreak,
    };
    setActiveWager(wager);
    return true;
  }, [activeWager, economia, spendMonedas]);

  /**
   * Check the wager result given the current streak.
   * - 'won'    → 7 days elapsed and streak is still active
   * - 'lost'   → streak was broken during the wager period
   * - 'active' → wager is still in progress
   * - null     → no active wager
   */
  const checkWagerResult = useCallback((currentStreak: number): WagerResult => {
    if (!activeWager) return null;

    const today = new Date().toISOString().split('T')[0];
    const elapsed = daysBetween(activeWager.startDate, today);

    // Streak broke — user lost
    if (currentStreak <= 0) return 'lost';

    // 7 days passed and streak is still alive — user won
    if (elapsed >= WAGER_DURATION && currentStreak > 0) return 'won';

    // Still in progress
    return 'active';
  }, [activeWager]);

  /**
   * Resolve a completed wager (won or lost).
   * If won, awards 2x the wagered amount.
   * Clears the active wager.
   */
  const resolveWager = useCallback(async (currentStreak: number): Promise<WagerResult> => {
    const result = checkWagerResult(currentStreak);
    if (result === 'active' || result === null) return result;

    if (result === 'won' && activeWager) {
      // Award 2x the wagered amount (user already spent the initial amount)
      await gainMonedas.mutateAsync(activeWager.amount * 2);
    }
    // If lost, coins were already deducted at placement time

    setActiveWager(null);
    return result;
  }, [checkWagerResult, activeWager, gainMonedas]);

  return {
    activeWager,
    validAmounts: VALID_AMOUNTS,
    wagerDuration: WAGER_DURATION,
    placeWager,
    checkWagerResult,
    resolveWager,
  };
}
