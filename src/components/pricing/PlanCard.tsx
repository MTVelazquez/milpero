import { Check, Sparkle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { Plan } from '@/data/pricing';
import type { BillingPeriod } from '@/components/pricing/PriceToggle';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { PlanType } from '@/hooks/usePlan';

// Map pricing plan IDs to DB plan keys
const PLAN_ID_TO_KEY: Record<string, PlanType> = {
  community: 'comunidad',
  basic: 'basico',
  pro: 'pro',
  cooperative: 'cooperativa',
};

export type DynamicPriceOverride = {
  monthly: number;
  annual: number;
  daily: number;
  hectares?: number;
} | null;

interface Props {
  plan: Plan;
  billingPeriod: BillingPeriod;
  index: number;
  horizontal?: boolean;
  userPlan?: PlanType | null;
  onUpgrade?: (targetPlan: PlanType) => void;
  priceOverride?: DynamicPriceOverride;
}

const PLAN_ORDER: PlanType[] = ['comunidad', 'basico', 'pro', 'cooperativa'];

const badgeColorMap = {
  primary: 'bg-primary text-primary-foreground',
  secondary: 'bg-secondary text-secondary-foreground',
  muted: 'bg-muted-foreground text-primary-foreground',
};

const STORYMAP_PLACEHOLDER = '##STORYMAP##';
const STORYMAP_TEXT = 'Historial de mi Parcela (StoryMap interactivo)';

export function PlanCard({ plan, billingPeriod, index, horizontal, userPlan, onUpgrade, priceOverride }: Props) {
  const [priceKey, setPriceKey] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    setPriceKey((k) => k + 1);
  }, [billingPeriod, priceOverride?.monthly]);

  const planKey = PLAN_ID_TO_KEY[plan.id];
  const isLoggedIn = userPlan != null;
  const isCurrent = isLoggedIn && userPlan === planKey;
  const isHigher = isLoggedIn && PLAN_ORDER.indexOf(planKey) > PLAN_ORDER.indexOf(userPlan!);

  const fmt = (n: number) => n.toLocaleString('es-MX');

  const renderPrice = () => {
    // Check if plan is unavailable for this hectare tier (e.g., Basic for 200ha)
    const isUnavailable = priceOverride === null;

    if (isUnavailable) {
      return (
        <div>
          <span className="text-2xl text-muted-foreground">—</span>
          <p className="text-sm text-muted-foreground font-sans mt-1">No disponible para 100-200 ha</p>
          <p className="text-xs font-sans mt-1.5 text-primary">Mejora a Pro para más hectáreas</p>
        </div>
      );
    }

    if (plan.freeLabel) {
      return (
        <>
          <span className="text-4xl">{plan.freeLabel}</span>
          {plan.freeSubLabel && (
            <p className="text-sm text-muted-foreground font-sans mt-1">{plan.freeSubLabel}</p>
          )}
        </>
      );
    }
    if (plan.quoteLabel) {
      return (
        <>
          <span className="text-2xl">{plan.quoteLabel}</span>
          {plan.quoteSubLabel && (
            <p className="text-sm text-muted-foreground font-sans mt-1">{plan.quoteSubLabel}</p>
          )}
        </>
      );
    }

    // Dynamic price from override or plan defaults
    const monthly = priceOverride?.monthly ?? plan.monthlyPrice;
    const annual = priceOverride?.annual ?? plan.annualPrice;
    const daily = priceOverride?.daily;
    const ha = priceOverride?.hectares;

    if (annual != null && monthly != null) {
      const isAnnual = billingPeriod === 'annual';
      const equivalentMonthly = Math.round(annual / 12);

      // Daily cost line
      const dailyLine = daily && ha
        ? plan.id === 'pro'
          ? `$${daily} al día · incluye StoryMap`
          : `$${daily} al día para proteger tus ${ha} ha`
        : null;

      if (isAnnual) {
        return (
          <div key={priceKey} className="animate-fade-in">
            <span className="text-sm font-sans line-through text-muted-foreground">
              ${fmt(monthly)}/mes
            </span>
            <div className="flex items-baseline gap-1.5">
              <span className="text-3xl lg:text-4xl">
                ${fmt(equivalentMonthly)}
              </span>
              <span className="text-base text-muted-foreground font-sans">MXN/mes</span>
            </div>
            <p className="text-sm text-muted-foreground font-sans mt-1">
              Facturado anualmente · ${fmt(annual)} MXN
            </p>
            {dailyLine && (
              <p className="text-xs font-sans mt-1.5" style={{ color: '#2e7d32' }}>{dailyLine}</p>
            )}
          </div>
        );
      }

      return (
        <div key={priceKey} className="animate-fade-in">
          <span className="text-3xl lg:text-4xl">
            ${fmt(monthly)}
          </span>
          <span className="text-base text-muted-foreground font-sans ml-1">MXN/mes</span>
          <p className="text-sm text-muted-foreground font-sans mt-1">Facturado mensualmente</p>
          {dailyLine && (
            <p className="text-xs font-sans mt-1.5" style={{ color: '#2e7d32' }}>{dailyLine}</p>
          )}
        </div>
      );
    }
    return null;
  };

  const getButtonConfig = () => {
    // Plan is unavailable for this hectare tier
    if (priceOverride === null) {
      return { label: 'No disponible', variant: 'outline' as const, disabled: true, action: () => {} };
    }

    if (plan.ctaAction === 'contact') {
      return { label: plan.cta, variant: plan.ctaVariant, disabled: false, action: () => navigate(`/contact?plan=${plan.id}`) };
    }
    if (!isLoggedIn) {
      if (plan.ctaAction === 'register') {
        return { label: plan.cta, variant: plan.ctaVariant, disabled: false, action: () => navigate('/auth?tab=register') };
      }
      return { label: plan.cta, variant: plan.ctaVariant, disabled: false, action: () => navigate(`/auth?tab=register&plan=${planKey}`) };
    }
    if (isCurrent) {
      return { label: 'Plan actual', variant: 'outline' as const, disabled: true, action: () => {} };
    }
    if (isHigher) {
      return { label: 'Mejorar →', variant: 'default' as const, disabled: false, action: () => onUpgrade?.(planKey) };
    }
    return { label: 'Cambiar', variant: 'outline' as const, disabled: false, action: () => onUpgrade?.(planKey) };
  };

  const btn = getButtonConfig();

  const renderButton = (extraClass?: string) => (
    <Button
      variant={btn.variant === 'outline' ? 'outline' : 'default'}
      className={cn(extraClass, isCurrent && 'opacity-50 cursor-not-allowed')}
      disabled={btn.disabled}
      onClick={btn.action}
    >
      {btn.label}
    </Button>
  );

  const renderFeature = (f: string, i: number) => {
    if (f === STORYMAP_PLACEHOLDER) {
      return (
        <li key={i} className="flex items-start gap-2 text-sm font-sans">
          <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />
          <span>
            {STORYMAP_TEXT}
            <span className="ml-1.5 inline-flex items-center gap-0.5 text-[10px] font-semibold px-1.5 py-0.5 rounded bg-primary/10 text-primary">
              <Sparkle className="h-3 w-3" /> Nuevo
            </span>
          </span>
        </li>
      );
    }
    return (
      <li key={i} className="flex items-start gap-2 text-sm font-sans">
        <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />
        <span>{f}</span>
      </li>
    );
  };

  return (
    <AnimatedSection delay={index * 0.08}>
      <div
        className={cn(
          'rounded-xl bg-card transition-shadow',
          isCurrent
            ? 'border-2 shadow-card-hover'
            : plan.featured
              ? 'border-2 border-primary shadow-card-hover'
              : 'border border-border shadow-card',
          horizontal
            ? 'p-6 md:p-8 flex flex-col md:flex-row md:items-center gap-6'
            : 'p-6 flex flex-col h-full'
        )}
        style={isCurrent ? { borderColor: '#2e7d32' } : undefined}
      >
        <div className={cn(horizontal ? 'md:w-1/3 shrink-0' : '')}>
          {isCurrent && (
            <span className="inline-block text-xs font-sans font-semibold px-2.5 py-1 rounded-md mb-3 text-white" style={{ background: '#2e7d32' }}>
              Tu plan actual
            </span>
          )}
          {!isCurrent && plan.badge && (
            <span className={cn(
              'inline-block text-xs font-sans font-semibold px-2.5 py-1 rounded-md mb-3',
              badgeColorMap[plan.badgeColor ?? 'muted']
            )}>
              {plan.badge}
            </span>
          )}

          <h3 className="text-2xl font-bold">{plan.name}</h3>
          <p className="text-sm text-muted-foreground font-sans mt-1 mb-4">{plan.subtitle}</p>

          <div className={cn('min-h-[72px] flex flex-col justify-center', horizontal ? 'mb-4 md:mb-0' : 'mb-6')}>
            {renderPrice()}
          </div>

          {horizontal && renderButton('w-full md:w-auto mt-2')}
        </div>

        {horizontal ? (
          <ul className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
            {plan.features.map((f, i) => renderFeature(f, i))}
          </ul>
        ) : (
          <>
            {renderButton('w-full mb-6')}
            <ul className="space-y-2.5 flex-1">
              {plan.features.map((f, i) => renderFeature(f, i))}
            </ul>
          </>
        )}
      </div>
    </AnimatedSection>
  );
}
