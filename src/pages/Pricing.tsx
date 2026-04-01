import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Leaf, ArrowRight, Instagram, Linkedin, MessageCircle, Youtube } from 'lucide-react';
import { PublicHeader } from '@/components/layout/PublicHeader';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { PlanCard } from '@/components/pricing/PlanCard';
import { PriceToggle, type BillingPeriod } from '@/components/pricing/PriceToggle';
import { HectareSelector } from '@/components/pricing/HectareSelector';
import { ROICalculator } from '@/components/pricing/ROICalculator';
import { CompareTable } from '@/components/pricing/CompareTable';
import { FAQ } from '@/components/pricing/FAQ';
import { UpgradeModal } from '@/components/pricing/UpgradeModal';
import { plans, hectarePricing, hectareValues, type HectareTier } from '@/data/pricing';
import { useAuth } from '@/contexts/AuthContext';
import type { PlanType } from '@/hooks/usePlan';
import { useAppStore } from '@/lib/store';
import { getTheme } from '@/lib/theme';

export default function Pricing() {
  const navigate = useNavigate();
  const { user, profile } = useAuth();
  const t = getTheme(useAppStore((s) => s.theme));

  const [billingPeriod, setBillingPeriod] = useState<BillingPeriod>('annual');
  const [hectareTier, setHectareTier] = useState<HectareTier>('10');
  const [upgradeTarget, setUpgradeTarget] = useState<PlanType | null>(null);
  const userPlan = user ? (((profile as any)?.plan as PlanType) || 'comunidad') : null;

  const ha = hectareValues[hectareTier];
  const basicoPricing = hectarePricing.basico[hectareTier];
  const proPricing = hectarePricing.pro[hectareTier];

  // Theme-aware section backgrounds
  const isDark = useAppStore((s) => s.theme) === 'dark';
  const sectionBg = isDark ? t.bg : '#ffffff';
  const sectionAltBg = isDark ? t.card : '#faf8f5';
  const noteMuted = isDark ? t.textSecondary : '#8a7e6b';

  return (
    <div className="min-h-screen" style={{ background: t.bg }}>
      <PublicHeader currentPage="pricing" variant="solid" />

      {/* Header */}
      <section className="pt-16 pb-8" style={{ background: sectionBg }}>
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <AnimatedSection>
            <SectionHeading
              badge="Precios"
              title={<>Planes y <em className="not-italic" style={{ color: '#58CC02' }}>precios</em></>}
              subtitle="Elige el ideal para tu campo. Cancela cuando quieras."
            />
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <PriceToggle value={billingPeriod} onChange={setBillingPeriod} />
          </AnimatedSection>

          <AnimatedSection delay={0.15}>
            <HectareSelector value={hectareTier} onChange={setHectareTier} />
          </AnimatedSection>
        </div>
      </section>

      {/* Plans */}
      <section className="pb-16" style={{ background: sectionBg }}>
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          {/* 3-column grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            {/* Comunidad */}
            <PlanCard
              plan={plans[0]}
              billingPeriod={billingPeriod}
              index={0}
              userPlan={userPlan}
              onUpgrade={setUpgradeTarget}
            />
            {/* Básico */}
            <PlanCard
              plan={plans[1]}
              billingPeriod={billingPeriod}
              index={1}
              userPlan={userPlan}
              onUpgrade={setUpgradeTarget}
              priceOverride={basicoPricing ? { ...basicoPricing, hectares: ha } : null}
            />
            {/* Pro */}
            <PlanCard
              plan={plans[2]}
              billingPeriod={billingPeriod}
              index={2}
              userPlan={userPlan}
              onUpgrade={setUpgradeTarget}
              priceOverride={proPricing ? { ...proPricing, hectares: ha } : null}
            />
          </div>

          {/* Cooperativa horizontal */}
          {plans[3] && (
            <PlanCard
              plan={plans[3]}
              billingPeriod={billingPeriod}
              index={3}
              horizontal
              userPlan={userPlan}
              onUpgrade={setUpgradeTarget}
            />
          )}
        </div>
      </section>

      {/* ROI Calculator */}
      <section className="py-12" style={{ background: sectionAltBg }}>
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <ROICalculator hectareTier={hectareTier} />
        </div>
      </section>

      {/* Compare Table */}
      <section style={{ background: sectionBg }}>
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <CompareTable />
        </div>
      </section>

      {/* Academia Note */}
      <section className="py-8" style={{ background: sectionBg }}>
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 text-center">
          <p className="font-sans" style={{ color: noteMuted }}>
            ¿Eres universidad, centro de investigación u ONG? Contáctanos para descuentos especiales.{' '}
            <button onClick={() => navigate('/contact?plan=academia')} className="text-primary font-medium hover:underline inline-flex items-center gap-1">
              Contactar <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </p>
          <p className="text-xs font-sans max-w-3xl mx-auto mt-4" style={{ color: noteMuted }}>
            Los precios mostrados son en MXN y no incluyen impuestos. El plan anual incluye 2 meses gratis.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16" style={{ background: sectionAltBg }}>
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <FAQ />
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16" style={{ background: t.text, color: t.bg }}>
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <div className="grid md:grid-cols-4 gap-10 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Leaf className="h-5 w-5 text-primary" strokeWidth={1.5} />
                <span className="text-lg font-serif">SmartGrow</span>
              </div>
              <p className="text-sm font-sans leading-[1.7] mb-4" style={{ opacity: 0.5 }}>Agricultura de precisión para el campo moderno.</p>
              <div className="flex items-center gap-4">
                {[
                  { icon: Instagram, href: '#' },
                  { icon: Linkedin, href: '#' },
                  { icon: MessageCircle, href: '#' },
                  { icon: Youtube, href: '#' },
                ].map((s, i) => (
                  <a key={i} href={s.href} className="hover:text-primary transition-colors duration-200" style={{ opacity: 0.4 }}>
                    <s.icon className="h-5 w-5" strokeWidth={1.5} />
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-sans font-semibold uppercase mb-4" style={{ fontSize: 11, letterSpacing: '0.2em', opacity: 0.5 }}>Producto</h4>
              <div className="space-y-3 font-sans text-sm">
                <Link to="/precios" className="block transition-colors duration-200" style={{ opacity: 0.6 }}>Precios</Link>
                <Link to="/mi-campo" className="block transition-colors duration-200" style={{ opacity: 0.6 }}>Dashboard</Link>
              </div>
            </div>
            <div>
              <h4 className="font-sans font-semibold uppercase mb-4" style={{ fontSize: 11, letterSpacing: '0.2em', opacity: 0.5 }}>Empresa</h4>
              <div className="space-y-3 font-sans text-sm">
                <Link to="/about" className="block transition-colors duration-200" style={{ opacity: 0.6 }}>Nosotros</Link>
                <Link to="/contact" className="block transition-colors duration-200" style={{ opacity: 0.6 }}>Contacto</Link>
              </div>
            </div>
            <div>
              <h4 className="font-sans font-semibold uppercase mb-4" style={{ fontSize: 11, letterSpacing: '0.2em', opacity: 0.5 }}>Legal</h4>
              <div className="space-y-3 font-sans text-sm">
                <Link to="/privacy" className="block transition-colors duration-200" style={{ opacity: 0.6 }}>Privacidad</Link>
              </div>
            </div>
          </div>
          <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4" style={{ borderTop: `1px solid rgba(${isDark ? '240,243,245' : '0,0,0'},0.1)` }}>
            <p className="text-sm font-sans" style={{ opacity: 0.35 }}>© {new Date().getFullYear()} SmartGrow Ecosystem. Todos los derechos reservados.</p>
            <a href="https://profiles.eco/smartgrow?ref=tm" rel="noopener" target="_blank">
              <img className="opacity-25 hover:opacity-50 transition-opacity duration-200" alt=".eco profile" src="https://trust.profiles.eco/smartgrow/eco-button.svg?color=%234A5D23" style={{ maxWidth: '2.5rem' }} />
            </a>
          </div>
        </div>
      </footer>

      {/* Upgrade Modal */}
      {upgradeTarget && (
        <UpgradeModal
          open={!!upgradeTarget}
          onOpenChange={(open) => { if (!open) setUpgradeTarget(null); }}
          targetPlan={upgradeTarget}
        />
      )}
    </div>
  );
}
