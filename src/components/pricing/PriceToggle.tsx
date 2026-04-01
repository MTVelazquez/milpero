import { Button } from '@/components/ui/button';

export type BillingPeriod = 'monthly' | 'annual';

interface Props {
  value: BillingPeriod;
  onChange: (v: BillingPeriod) => void;
}

export function PriceToggle({ value, onChange }: Props) {
  return (
    <div className="flex items-center justify-center gap-2 mb-6">
      <Button
        variant={value === 'monthly' ? 'default' : 'outline'}
        size="sm"
        onClick={() => onChange('monthly')}
        className="text-sm"
      >
        Mensual
      </Button>
      <Button
        variant={value === 'annual' ? 'default' : 'outline'}
        size="sm"
        onClick={() => onChange('annual')}
        className="text-sm"
      >
        Anual
        <span className="ml-1.5 text-xs bg-primary text-primary-foreground px-1.5 py-0.5 rounded">
          2 meses gratis
        </span>
      </Button>
    </div>
  );
}
