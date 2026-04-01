import { useAuth } from '@/contexts/AuthContext';
import { usePublicView } from '@/contexts/PublicViewContext';

export type PlanType = 'comunidad' | 'basico' | 'pro' | 'cooperativa';

interface PlanConfig {
  canAccessNDMI: boolean;
  canAccessEVI: boolean;
  canAccessTermico: boolean;
  canAccessPredicciones: boolean;
  maxHistorialMeses: number;
}

const PLAN_CONFIG: Record<PlanType, PlanConfig> = {
  comunidad: {
    canAccessNDMI: false,
    canAccessEVI: false,
    canAccessTermico: false,
    canAccessPredicciones: false,
    maxHistorialMeses: 1,
  },
  basico: {
    canAccessNDMI: true,
    canAccessEVI: true,
    canAccessTermico: false,
    canAccessPredicciones: false,
    maxHistorialMeses: 12,
  },
  pro: {
    canAccessNDMI: true,
    canAccessEVI: true,
    canAccessTermico: true,
    canAccessPredicciones: true,
    maxHistorialMeses: 36,
  },
  cooperativa: {
    canAccessNDMI: true,
    canAccessEVI: true,
    canAccessTermico: true,
    canAccessPredicciones: true,
    maxHistorialMeses: 60,
  },
};

const PLAN_LABELS: Record<PlanType, string> = {
  comunidad: 'Comunidad',
  basico: 'Básico',
  pro: 'Pro',
  cooperativa: 'Cooperativa',
};

export function usePlan() {
  const { profile } = useAuth();
  const { isPublicView } = usePublicView();
  // In public view, grant full access so shared blocks render all data
  const plan = isPublicView ? 'pro' as PlanType : (((profile as any)?.plan as PlanType) || 'comunidad');
  const config = PLAN_CONFIG[plan] ?? PLAN_CONFIG.comunidad;

  return {
    plan,
    planLabel: PLAN_LABELS[plan] ?? 'Comunidad',
    ...config,
  };
}

export function getNextPlan(current: PlanType): PlanType | null {
  const order: PlanType[] = ['comunidad', 'basico', 'pro', 'cooperativa'];
  const idx = order.indexOf(current);
  return idx < order.length - 1 ? order[idx + 1] : null;
}

export { PLAN_LABELS };
