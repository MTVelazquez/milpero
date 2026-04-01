import { cn } from '@/lib/utils';
import { type HectareTier, hectareLabels } from '@/data/pricing';

const tiers: HectareTier[] = ['10', '30', '50', '100', '200'];

interface Props {
  value: HectareTier;
  onChange: (v: HectareTier) => void;
}

export function HectareSelector({ value, onChange }: Props) {
  return (
    <div className="flex flex-col items-center gap-3 mb-8">
      <p className="text-sm font-sans font-medium text-foreground">¿Cuántas hectáreas tienes?</p>
      <div className="inline-flex rounded-lg border border-border bg-muted/30 p-1 gap-1 flex-wrap justify-center">
        {tiers.map((tier) => (
          <button
            key={tier}
            onClick={() => onChange(tier)}
            className={cn(
              'px-3 py-2 rounded-md text-sm font-sans font-medium transition-all duration-200',
              value === tier
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
            )}
          >
            {hectareLabels[tier]}
          </button>
        ))}
      </div>
    </div>
  );
}
