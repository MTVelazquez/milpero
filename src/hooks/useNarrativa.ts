import { useMemo } from 'react';
import { useProgresion } from './useProgresion';
import { useEventosNarrativos } from './useEventosNarrativos';
import { useMisiones } from './useMisiones';
import { useLogros } from './useLogros';
import { getGreeting, getCompanionMessage, getStreakNarrative } from '@/lib/narrativeEngine';
import { getNivelForXP, getXPProgress, getXPToNextLevel } from '@/lib/xpConfig';

export function useNarrativa() {
  const { progresion } = useProgresion();
  const { eventos, noLeidos } = useEventosNarrativos();
  const { misiones, diarias, semanales } = useMisiones();
  const { logros } = useLogros();

  const narrativa = useMemo(() => {
    const xp = progresion?.xp_total ?? 0;
    const nivel = getNivelForXP(xp);
    const progress = getXPProgress(xp);
    const toNext = getXPToNextLevel(xp);
    const racha = progresion?.racha_dias ?? 0;

    return {
      greeting: getGreeting(),
      streakMessage: getStreakNarrative(racha),
      companionMessage: getCompanionMessage(),
      nivel,
      xp,
      progress,
      toNext,
      racha,
      rachaMax: progresion?.racha_max ?? 0,
      eventosRecientes: eventos.slice(0, 10),
      noLeidos,
      misionesActivas: misiones.length,
      diariasCompletas: diarias.filter((m) => m.estado === 'completada').length,
      diariasTotal: diarias.length,
      semanalesCompletas: semanales.filter((m) => m.estado === 'completada').length,
      semanalesTotal: semanales.length,
      logrosDesbloqueados: logros.filter((l) => l.desbloqueado).length,
      logrosTotal: logros.length,
    };
  }, [progresion, eventos, noLeidos, misiones, diarias, semanales, logros]);

  return narrativa;
}
