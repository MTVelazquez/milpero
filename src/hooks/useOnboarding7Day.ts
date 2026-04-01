import { useState, useCallback, useMemo, useEffect } from 'react';

// ──────────────────────────────────────────────────────────────
// useOnboarding7Day — 7-Day Progressive Onboarding Hook
// Based on Master Plan Section 5 and CONTENT_NARRATIVA day schedule
// ──────────────────────────────────────────────────────────────

const STORAGE_KEY = 'smartgrow_onboarding';

// --- Types ---

export interface OnboardingTask {
  id: string;
  title: string;
  description: string;
  completed: boolean;
}

export interface OnboardingState {
  currentDay: number; // 0-7
  completedSteps: string[];
  firstLoginDate: string; // ISO date string (YYYY-MM-DD)
  isComplete: boolean;
  skipped: boolean;
}

interface UseOnboarding7DayReturn {
  /** Current onboarding day (0-7). 0 = registration day. */
  day: number;
  /** True if user has not yet completed or skipped the 7-day onboarding */
  isNewUser: boolean;
  /** Tasks for today's onboarding day */
  todaysTasks: OnboardingTask[];
  /** Mark a step as completed */
  completeStep: (stepId: string) => void;
  /** Skip the entire onboarding flow */
  skipOnboarding: () => void;
  /** Progress percentage 0-100 across all 7 days */
  progress: number;
  /** The full persisted state */
  state: OnboardingState;
}

// --- Day definitions ---

const DAY_TASKS: Record<number, Omit<OnboardingTask, 'completed'>[]> = {
  0: [
    { id: 'day0_register', title: 'Regístrate como Guardián', description: 'Crea tu cuenta y completa tu perfil.' },
    { id: 'day0_name_planta', title: 'Nombra tu PlantaGuardiana', description: 'Dale un nombre a tu compañera. Crecerá contigo.' },
    { id: 'day0_add_parcela', title: 'Agrega tu primera parcela', description: 'Dibuja o sube el polígono de tu terreno.' },
  ],
  1: [
    { id: 'day1_morning_patrol', title: 'Patrulla matutina', description: 'Revisa el briefing de tu campo y confirma.' },
    { id: 'day1_first_mission', title: 'Completa tu primera misión', description: 'Completa la misión del día para ganar XP.' },
  ],
  2: [
    { id: 'day2_check_alerts', title: 'Revisa tus alertas', description: 'Aprende a leer y responder alertas de tu campo.' },
    { id: 'day2_first_minigame', title: 'Juega tu primer minijuego', description: '¿Plaga o amigo? Entrena tu ojo de Guardián.' },
  ],
  3: [
    { id: 'day3_mission_hub', title: 'Explora el Hub de Misiones', description: 'Descubre misiones diarias, semanales y especiales.' },
    { id: 'day3_streak_explanation', title: 'Entiende tu racha', description: 'Tu racha protege tu progreso. No la dejes caer.' },
  ],
  4: [
    { id: 'day4_leaderboard', title: 'Descubre el Leaderboard', description: 'Mira cómo se comparan otros Guardianes de tu zona.' },
    { id: 'day4_social_proof', title: 'Conoce a otros agricultores', description: '3 agricultores cerca de ti también patrullaron hoy.' },
  ],
  5: [
    { id: 'day5_tienda', title: 'Visita la Tienda', description: 'Descubre qué puedes hacer con tus monedas.' },
    { id: 'day5_coins_explanation', title: 'Aprende sobre monedas', description: 'Gana monedas con misiones y minijuegos. Gástalas en la tienda.' },
  ],
  6: [
    { id: 'day6_weekend_challenge', title: 'Reto de fin de semana', description: 'Completa el desafío especial del fin de semana.' },
    { id: 'day6_customize', title: 'Personaliza tu campo', description: 'Nombra tu campo y elige un accesorio para tu PlantaGuardiana.' },
  ],
  7: [
    { id: 'day7_full_access', title: 'Acceso completo desbloqueado', description: 'Todas las funciones de SmartGrow están disponibles.' },
    { id: 'day7_guardian_badge', title: 'Recibe tu insignia de Guardián', description: '¡Felicidades! Eres un Guardián del Campo.' },
  ],
};

/** Total number of steps across all 8 days (0-7) */
const TOTAL_STEPS = Object.values(DAY_TASKS).reduce((sum, tasks) => sum + tasks.length, 0);

// --- Day label text for the banner ---

export const DAY_HEADLINES: Record<number, string> = {
  0: 'Tu planta acaba de brotar',
  1: 'Primera patrulla — revisa tu campo',
  2: 'Conoce tu tierra — defiende tu campo',
  3: 'Hub de Misiones — tu camino de Guardián',
  4: 'Tabla de clasificación — conoce a otros Guardianes',
  5: 'Tienda — invierte tus monedas',
  6: 'Reto de fin de semana — demuestra tu nivel',
  7: '¡Bienvenido al Círculo de Guardianes!',
};

// --- Persistence helpers ---

function loadState(): OnboardingState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as OnboardingState;
      // Validate shape
      if (
        typeof parsed.currentDay === 'number' &&
        Array.isArray(parsed.completedSteps) &&
        typeof parsed.firstLoginDate === 'string'
      ) {
        return parsed;
      }
    }
  } catch {
    // corrupted data — reset
  }
  return createInitialState();
}

function saveState(state: OnboardingState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // localStorage full or unavailable — degrade silently
  }
}

function createInitialState(): OnboardingState {
  return {
    currentDay: 0,
    completedSteps: [],
    firstLoginDate: new Date().toISOString().slice(0, 10),
    isComplete: false,
    skipped: false,
  };
}

/** Calculate the calendar day offset from first login */
function calcDayFromDate(firstLoginDate: string): number {
  const first = new Date(firstLoginDate + 'T00:00:00');
  const now = new Date();
  const diffMs = now.getTime() - first.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  return Math.min(Math.max(diffDays, 0), 7);
}

// --- Hook ---

export function useOnboarding7Day(): UseOnboarding7DayReturn {
  const [state, setState] = useState<OnboardingState>(loadState);

  // Recalculate the current day based on calendar diff on each mount
  useEffect(() => {
    if (state.isComplete || state.skipped) return;

    const calendarDay = calcDayFromDate(state.firstLoginDate);
    if (calendarDay !== state.currentDay) {
      setState((prev) => {
        const next = { ...prev, currentDay: calendarDay };
        // Auto-complete on day 7 if all prior steps done
        if (calendarDay >= 7) {
          next.isComplete = true;
        }
        saveState(next);
        return next;
      });
    }
  }, [state.firstLoginDate, state.currentDay, state.isComplete, state.skipped]);

  const completeStep = useCallback((stepId: string) => {
    setState((prev) => {
      if (prev.completedSteps.includes(stepId)) return prev;

      const completedSteps = [...prev.completedSteps, stepId];
      const next: OnboardingState = {
        ...prev,
        completedSteps,
      };

      // If all day-7 tasks are completed, mark onboarding as done
      const day7Tasks = DAY_TASKS[7] || [];
      const allDay7Done = day7Tasks.every((t) => completedSteps.includes(t.id));
      if (allDay7Done && prev.currentDay >= 7) {
        next.isComplete = true;
      }

      saveState(next);
      return next;
    });
  }, []);

  const skipOnboarding = useCallback(() => {
    setState((prev) => {
      const next: OnboardingState = {
        ...prev,
        isComplete: true,
        skipped: true,
      };
      saveState(next);
      return next;
    });
  }, []);

  const todaysTasks: OnboardingTask[] = useMemo(() => {
    const dayDef = DAY_TASKS[state.currentDay] || [];
    return dayDef.map((task) => ({
      ...task,
      completed: state.completedSteps.includes(task.id),
    }));
  }, [state.currentDay, state.completedSteps]);

  const progress = useMemo(() => {
    if (state.isComplete) return 100;
    return Math.round((state.completedSteps.length / TOTAL_STEPS) * 100);
  }, [state.completedSteps.length, state.isComplete]);

  const isNewUser = !state.isComplete && !state.skipped;

  return {
    day: state.currentDay,
    isNewUser,
    todaysTasks,
    completeStep,
    skipOnboarding,
    progress,
    state,
  };
}
