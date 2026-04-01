import { createContext, useContext, useEffect, useCallback, useState, ReactNode } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useProgresion } from '@/hooks/useProgresion';
import { useMisiones } from '@/hooks/useMisiones';
import { useLogros } from '@/hooks/useLogros';
import { useEventosNarrativos } from '@/hooks/useEventosNarrativos';
import { useEconomia } from '@/hooks/useEconomia';
import type { ProgresionUsuario, XPSource, LogroCompleto, EconomiaUsuario } from '@/types/gamificacion';
import { getNivelForXP, checkLevelUp, XP_AMOUNTS, COIN_AMOUNTS } from '@/lib/xpConfig';
import { getTaskNarrative, getLevelUpNarrative } from '@/lib/narrativeEngine';
import { toast } from '@/hooks/use-toast';

interface GamificacionContextType {
  progresion: ProgresionUsuario | null;
  economia: EconomiaUsuario | null;
  isLoading: boolean;
  awardXP: (source: XPSource, amount?: number) => Promise<void>;
  awardCoins: (amount: number) => Promise<void>;
  recentAchievements: LogroCompleto[];
  recentLevelUp: { nivel: number; nombre: string } | null;
  dismissLevelUp: () => void;
}

const GamificacionContext = createContext<GamificacionContextType | undefined>(undefined);

export function GamificacionProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const { progresion, isLoading, initProgresion, awardXP: rawAwardXP, updateStreak } = useProgresion();
  const { assignMissions } = useMisiones();
  const { logros, unlockLogro } = useLogros();
  const { crearEvento } = useEventosNarrativos();
  const { economia, initEconomia, gainMonedas } = useEconomia();
  const [recentAchievements, setRecentAchievements] = useState<LogroCompleto[]>([]);
  const [recentLevelUp, setRecentLevelUp] = useState<{ nivel: number; nombre: string } | null>(null);

  // Initialize progression + economia + update streak on login
  useEffect(() => {
    if (!user) return;
    initProgresion.mutate(undefined, {
      onSuccess: () => {
        updateStreak.mutate();
      },
    });
    initEconomia.mutate();
  }, [user?.id]);

  // Assign daily missions on login
  useEffect(() => {
    if (!user || !progresion) return;
    const today = new Date().toISOString().split('T')[0];
    const lastLogin = progresion.ultimo_login;
    if (lastLogin !== today) {
      assignMissions.mutate();
    }
  }, [user?.id, progresion?.ultimo_login]);

  const awardXP = useCallback(async (source: XPSource, amount?: number) => {
    const xpAmount = amount ?? XP_AMOUNTS[source] ?? 0;
    if (xpAmount === 0) return;

    const result = await rawAwardXP.mutateAsync({ source, amount: xpAmount });
    if (!result) return;

    // Auto-award coins for certain actions
    const coinAmount = COIN_AMOUNTS[source];
    if (coinAmount && coinAmount > 0) {
      gainMonedas.mutate(coinAmount);
    }

    // Check for level up
    if (result.leveledUp) {
      const nivelInfo = result.leveledUp;
      setRecentLevelUp({ nivel: nivelInfo.nivel, nombre: nivelInfo.nombre });
      crearEvento.mutate({
        usuario_id: user!.id,
        parcela_id: null,
        tipo: 'level_up',
        titulo: `Nivel ${nivelInfo.nivel}: ${nivelInfo.nombre}`,
        narrativa: getLevelUpNarrative(nivelInfo.nivel, nivelInfo.nombre),
        severidad: 'success',
      });
    }

    // Show XP toast (with coins if applicable)
    const coinText = coinAmount ? ` · 🪙 +${coinAmount}` : '';
    toast({
      title: `+${xpAmount} XP${coinText}`,
      description: getTaskNarrative(source.replace(/_/g, ' '), xpAmount),
    });
  }, [rawAwardXP, crearEvento, user, gainMonedas]);

  const awardCoins = useCallback(async (amount: number) => {
    if (amount <= 0) return;
    await gainMonedas.mutateAsync(amount);
  }, [gainMonedas]);

  // Listen for XP events from hooks
  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (detail?.source) {
        awardXP(detail.source as XPSource);
      }
    };
    window.addEventListener('sg:xp', handler);
    return () => window.removeEventListener('sg:xp', handler);
  }, [awardXP]);

  const dismissLevelUp = useCallback(() => {
    setRecentLevelUp(null);
  }, []);

  return (
    <GamificacionContext.Provider
      value={{
        progresion,
        economia,
        isLoading,
        awardXP,
        awardCoins,
        recentAchievements,
        recentLevelUp,
        dismissLevelUp,
      }}
    >
      {children}
    </GamificacionContext.Provider>
  );
}

export function useGamificacion() {
  const context = useContext(GamificacionContext);
  if (context === undefined) {
    throw new Error('useGamificacion must be used within a GamificacionProvider');
  }
  return context;
}
