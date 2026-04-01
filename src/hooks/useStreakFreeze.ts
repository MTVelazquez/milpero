import { useState, useCallback, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useEconomia } from '@/hooks/useEconomia';

// ──────────────────────────────────────────────────────────────
// Streak Freeze — protects a streak when the user misses a day
//
// Rules:
//   - 1 free freeze auto-granted every Monday
//   - Extra freezes purchasable with coins (50 coins each)
//   - Max 2 freezes equipped at once
//   - Freeze auto-activates when user misses a day
//   - State persisted in localStorage, synced to Supabase later
// ──────────────────────────────────────────────────────────────

export interface StreakFreezeState {
  /** Number of freezes currently available (0-2) */
  freezesAvailable: number;
  /** Whether the free weekly freeze has already been granted this week */
  freeGrantedThisWeek: boolean;
  /** ISO date string of the last Monday the free freeze was granted */
  lastFreeGrantDate: string | null;
  /** ISO date string if a freeze was consumed today (null otherwise) */
  freezeActiveToday: string | null;
}

const STORAGE_KEY = 'sg_streak_freeze';
const FREEZE_COST = 50;
const MAX_FREEZES = 2;

function getMonday(d: Date): string {
  const date = new Date(d);
  const day = date.getDay();
  const diff = day === 0 ? -6 : 1 - day; // adjust when day is Sunday
  date.setDate(date.getDate() + diff);
  return date.toISOString().split('T')[0];
}

function loadState(userId: string): StreakFreezeState {
  try {
    const raw = localStorage.getItem(`${STORAGE_KEY}_${userId}`);
    if (raw) return JSON.parse(raw);
  } catch { /* ignore */ }
  return {
    freezesAvailable: 0,
    freeGrantedThisWeek: false,
    lastFreeGrantDate: null,
    freezeActiveToday: null,
  };
}

function saveState(userId: string, state: StreakFreezeState) {
  try {
    localStorage.setItem(`${STORAGE_KEY}_${userId}`, JSON.stringify(state));
  } catch { /* ignore */ }
}

export function useStreakFreeze() {
  const { user } = useAuth();
  const { spendMonedas, economia } = useEconomia();
  const [state, setState] = useState<StreakFreezeState>(() =>
    user ? loadState(user.id) : {
      freezesAvailable: 0,
      freeGrantedThisWeek: false,
      lastFreeGrantDate: null,
      freezeActiveToday: null,
    }
  );

  // Persist every state change
  useEffect(() => {
    if (user) saveState(user.id, state);
  }, [state, user]);

  // Auto-grant free freeze on Monday (or first load of the week)
  useEffect(() => {
    if (!user) return;
    const thisMonday = getMonday(new Date());
    if (state.lastFreeGrantDate !== thisMonday && state.freezesAvailable < MAX_FREEZES) {
      setState((prev) => ({
        ...prev,
        freezesAvailable: Math.min(MAX_FREEZES, prev.freezesAvailable + 1),
        freeGrantedThisWeek: true,
        lastFreeGrantDate: thisMonday,
      }));
    }
  }, [user]); // eslint-disable-line react-hooks/exhaustive-deps

  /** Whether the user currently has at least 1 freeze equipped */
  const hasFreeze = state.freezesAvailable > 0;

  /** Whether the free weekly freeze was already claimed this week */
  const freezeUsedThisWeek = state.freeGrantedThisWeek && state.lastFreeGrantDate === getMonday(new Date());

  /** Whether a freeze is actively protecting today's streak */
  const isFreezeActiveToday = state.freezeActiveToday === new Date().toISOString().split('T')[0];

  /**
   * Consume one freeze to protect the streak for today.
   * Returns true if freeze was available and activated.
   */
  const activateFreeze = useCallback((): boolean => {
    if (state.freezesAvailable <= 0) return false;
    const today = new Date().toISOString().split('T')[0];
    setState((prev) => ({
      ...prev,
      freezesAvailable: prev.freezesAvailable - 1,
      freezeActiveToday: today,
    }));
    return true;
  }, [state.freezesAvailable]);

  /**
   * Purchase an additional freeze with coins.
   * Cost: 50 coins. Max 2 freezes equipped.
   * Returns true if purchase succeeded.
   */
  const purchaseFreeze = useCallback(async (): Promise<boolean> => {
    if (state.freezesAvailable >= MAX_FREEZES) return false;
    if (!economia || economia.monedas < FREEZE_COST) return false;

    const result = await spendMonedas.mutateAsync(FREEZE_COST);
    if (!result) return false;

    setState((prev) => ({
      ...prev,
      freezesAvailable: Math.min(MAX_FREEZES, prev.freezesAvailable + 1),
    }));
    return true;
  }, [state.freezesAvailable, economia, spendMonedas]);

  /**
   * Called by useProgresion's updateStreak when diffDays > 1.
   * Checks if a freeze can auto-activate to save the streak.
   * Returns true if the streak was saved by a freeze.
   */
  const tryAutoFreeze = useCallback((): boolean => {
    if (state.freezesAvailable <= 0) return false;
    const today = new Date().toISOString().split('T')[0];
    setState((prev) => ({
      ...prev,
      freezesAvailable: prev.freezesAvailable - 1,
      freezeActiveToday: today,
    }));
    return true;
  }, [state.freezesAvailable]);

  return {
    hasFreeze,
    freezesAvailable: state.freezesAvailable,
    freezeUsedThisWeek,
    isFreezeActiveToday,
    freezeCost: FREEZE_COST,
    maxFreezes: MAX_FREEZES,
    activateFreeze,
    purchaseFreeze,
    tryAutoFreeze,
  };
}
