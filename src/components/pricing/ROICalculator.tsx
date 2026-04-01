import { TrendingUp } from 'lucide-react';
import { type HectareTier, roiData, hectarePricing } from '@/data/pricing';
import { AnimatedSection } from '@/components/ui/AnimatedSection';

interface Props {
  hectareTier: HectareTier;
}

export function ROICalculator({ hectareTier }: Props) {
  const roi = roiData[hectareTier];
  const proAnnual = hectarePricing.pro[hectareTier].annual;
  const savingsLow = Math.round(roi.production * 0.03);
  const savingsHigh = Math.round(roi.production * 0.05);
  const roiLow = (savingsLow / proAnnual).toFixed(1);
  const roiHigh = (savingsHigh / proAnnual).toFixed(1);

  const fmt = (n: number) => n.toLocaleString('es-MX');

  return (
    <AnimatedSection>
      <div
        className="rounded-xl p-8 md:p-10 max-w-3xl mx-auto"
        style={{ background: '#f7f5f0', border: '1px solid #E0DDD4' }}
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: '#e6f4ea' }}>
            <TrendingUp className="h-5 w-5" style={{ color: '#2e7d32' }} />
          </div>
          <h3 className="text-xl font-serif text-foreground">
            ¿Vale la pena para tus {roi.ha} hectáreas?
          </h3>
        </div>

        <p className="font-sans text-sm leading-[1.8]" style={{ color: '#6b7c6b' }}>
          Tus <strong className="text-foreground">{roi.ha} hectáreas</strong> producen aproximadamente{' '}
          <strong className="text-foreground">${fmt(roi.production)} MXN/año</strong>.{' '}
          Con SmartGrow ahorras 3–5% en agua y fertilizante ={' '}
          <strong style={{ color: '#2e7d32' }}>${fmt(savingsLow)}–${fmt(savingsHigh)} MXN/año</strong>.{' '}
          El plan Pro te cuesta{' '}
          <strong className="text-foreground">${fmt(proAnnual)} MXN/año</strong>.
        </p>

        <div className="mt-5 inline-flex items-center gap-2 rounded-lg px-4 py-2.5" style={{ background: '#e6f4ea' }}>
          <span className="font-sans font-semibold text-sm" style={{ color: '#2e7d32' }}>
            Retorno de inversión: {roiLow}x a {roiHigh}x
          </span>
        </div>
      </div>
    </AnimatedSection>
  );
}
