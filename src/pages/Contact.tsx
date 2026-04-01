import { useState, useEffect } from 'react';
import { Leaf, ArrowRight, Check } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { PublicHeader } from '@/components/layout/PublicHeader';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { GlowButton } from '@/components/ui/GlowButton';
import { countries } from '@/data/countries';
import { z } from 'zod';
import { Link, useSearchParams } from 'react-router-dom';
import { FloatingContactButton } from '@/components/layout/FloatingContactButton';
import { useAppStore } from '@/lib/store';
import { getTheme } from '@/lib/theme';

const planMessages: Record<string, string> = {
  pro: 'Estoy interesado en el plan Pro para mi operación.',
  cooperativa: 'Estoy interesado en el plan Cooperativa para mi operación.',
  academia: 'Soy parte de una universidad/centro de investigación y me gustaría conocer descuentos especiales.',
  premium: 'Me interesan los servicios premium para grandes operaciones.',
  'visitas-campo': 'Me interesan las visitas de campo y capacitación presencial.',
  'hectareas-personalizadas': 'Necesito una cotización personalizada por hectáreas.',
  'sensores-adicionales': 'Me interesa contratar sensores adicionales.',
  'parcelas-adicionales': 'Me interesa contratar parcelas adicionales.',
  integraciones: 'Me interesan las integraciones con ArcGIS/Odoo.',
  'alta-resolucion': 'Me interesa el servicio de alta resolución satelital.',
};

const contactSchema = z.object({
  fullName: z.string().trim().min(1, 'El nombre es requerido').max(100),
  email: z.string().trim().email('Email inválido').max(255),
  phone: z.string().regex(/^\d{7,15}$/, 'El teléfono debe contener entre 7 y 15 dígitos'),
  company: z.string().max(100).optional(),
  hectares: z.number().positive().max(1000000).optional().nullable(),
  cultivo: z.string().max(50).optional(),
  message: z.string().max(1000).optional(),
});

const cultivos = ['Aguacate', 'Naranja', 'Caña', 'Maíz', 'Trigo', 'Sorgo', 'Otro'];

export default function Contact() {
  const [searchParams] = useSearchParams();
  const planParam = searchParams.get('plan');
  const defaultMessage = planParam ? (planMessages[planParam] || planMessages[planParam.replace(/^premium-/, '')] || `Estoy interesado en: ${planParam}`) : '';

  const t = getTheme(useAppStore((s) => s.theme));
  const isDark = useAppStore((s) => s.theme) === 'dark';

  const inputBg = isDark ? t.card : '#faf8f5';
  const inputBorder = isDark ? t.border : '#e2e8e0';

  const inputStyle: React.CSSProperties = {
    height: 48,
    background: inputBg,
    borderColor: inputBorder,
    borderRadius: 10,
    paddingLeft: 16,
    paddingRight: 16,
    color: t.text,
  };

  const [formData, setFormData] = useState({
    fullName: '', email: '', countryCode: '+52', phone: '',
    company: '', hectares: '', cultivo: '', message: defaultMessage,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const result = contactSchema.safeParse({
        fullName: formData.fullName, email: formData.email, phone: formData.phone,
        company: formData.company || undefined, hectares: formData.hectares ? parseFloat(formData.hectares) : null,
        cultivo: formData.cultivo || undefined, message: formData.message || undefined,
      });
      if (!result.success) {
        toast({ title: 'Error de validación', description: result.error.errors[0].message, variant: 'destructive' });
        setIsSubmitting(false);
        return;
      }
      const fullPhone = `${formData.countryCode} ${result.data.phone}`;
      const { error } = await supabase.from('leads').insert({
        full_name: formData.fullName, email: formData.email, phone: fullPhone,
        company: formData.company || null, hectares: formData.hectares ? parseFloat(formData.hectares) : null,
        cultivo: formData.cultivo || null, message: formData.message || null,
      } as any);
      if (error) {
        if (error.code === '23505') {
          toast({ title: 'Ya estás registrado', description: 'Ya recibimos tu información anteriormente.' });
          setIsSubmitting(false);
          return;
        }
        throw error;
      }
      toast({ title: '¡Mensaje enviado!', description: 'Te contactaremos pronto.' });
      setFormData({ fullName: '', email: '', countryCode: '+52', phone: '', company: '', hectares: '', cultivo: '', message: '' });
    } catch {
      toast({ title: 'Error al enviar', description: 'Intenta de nuevo.', variant: 'destructive' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen" style={{ background: t.bg }}>
      <PublicHeader currentPage="contact" variant="solid" />

      {/* ─── HERO ─── */}
      <section className="pt-28 md:pt-36 pb-12 md:pb-16" style={{ background: t.bg }}>
        <div className="container mx-auto px-5 text-center max-w-3xl">
          <AnimatedSection>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/15 bg-primary/[0.04] mb-6">
              <Leaf className="h-4 w-4 text-primary" strokeWidth={1.5} />
              <span className="text-xs font-sans font-semibold uppercase tracking-[0.15em] text-primary">Contacto</span>
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.05}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl mb-4 leading-[1.15]" style={{ color: t.text }}>
              Hablemos sobre tu campo.
            </h1>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <p className="text-lg md:text-xl font-sans mb-0 max-w-lg mx-auto leading-[1.8]" style={{ color: t.textSecondary }}>
              Agenda una demo gratuita o cuéntanos sobre tu operación. Te respondemos en menos de 24 horas.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* ─── FORM ─── */}
      <section className="pb-20 md:pb-28" style={{ background: t.bg }}>
        <div className="container mx-auto px-5">
          <AnimatedSection delay={0.15}>
            <div className="max-w-[900px] mx-auto">
              <div className="flex flex-col md:flex-row rounded-2xl overflow-hidden" style={{ boxShadow: isDark ? '0 2px 24px rgba(0,0,0,0.2)' : '0 2px 24px rgba(0,0,0,0.04)' }}>

                {/* Left column — Context */}
                <div className="md:w-[40%] bg-section-dark p-8 md:p-10 flex flex-col text-section-dark-foreground">
                  <span className="text-[32px] mb-4">👋</span>
                  <h2 className="font-serif text-[22px] leading-[1.3] mb-3">
                    Nos encanta conocer nuevos productores.
                  </h2>
                  <p className="text-sm opacity-70 font-sans leading-[1.7] mb-6">
                    Cuéntanos sobre tu operación y te haremos una propuesta personalizada en menos de 24 horas.
                  </p>
                  <div className="border-t border-section-dark-foreground/10 my-2" />
                  <div className="space-y-3 mt-6">
                    {['Demo gratuita de 30 min', 'Sin compromiso ni tarjeta', 'Soporte en español'].map((item) => (
                      <div key={item} className="flex items-center gap-2.5">
                        <Check className="h-4 w-4 opacity-60 shrink-0" strokeWidth={2} />
                        <span className="text-sm opacity-80 font-sans">{item}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-auto pt-10 space-y-1 opacity-50">
                    <p className="text-xs font-sans">contacto@smartgrow.mx</p>
                    <p className="text-xs font-sans">+52 1 (999) 123-4567</p>
                  </div>
                </div>

                {/* Right column — Form */}
                <div className="md:w-[60%] p-8 md:p-10" style={{ background: t.card }}>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <Label htmlFor="fullName" className="text-[13px] font-medium font-sans" style={{ color: t.text }}>Nombre completo *</Label>
                        <Input id="fullName" required value={formData.fullName} onChange={e => setFormData({ ...formData, fullName: e.target.value })} placeholder="Tu nombre" style={inputStyle} maxLength={100} />
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="email" className="text-[13px] font-medium font-sans" style={{ color: t.text }}>Email *</Label>
                        <Input id="email" type="email" required value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} placeholder="tu@email.com" style={inputStyle} maxLength={255} />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="phone" className="text-[13px] font-medium font-sans" style={{ color: t.text }}>Teléfono / WhatsApp *</Label>
                      <div className="flex gap-2">
                        <Select value={formData.countryCode} onValueChange={v => setFormData({ ...formData, countryCode: v })}>
                          <SelectTrigger className="w-[110px]" style={inputStyle}><SelectValue /></SelectTrigger>
                          <SelectContent>{countries.map(c => (<SelectItem key={c.code} value={c.code}><span className="flex items-center gap-2"><span>{c.flag}</span><span>{c.code}</span></span></SelectItem>))}</SelectContent>
                        </Select>
                        <Input id="phone" type="tel" required value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value.replace(/\D/g, '') })} placeholder="123 456 7890" className="flex-1" style={inputStyle} maxLength={15} />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="company" className="text-[13px] font-medium font-sans" style={{ color: t.text }}>Rancho / Empresa</Label>
                      <Input id="company" value={formData.company} onChange={e => setFormData({ ...formData, company: e.target.value })} placeholder="Nombre de tu rancho" style={inputStyle} maxLength={100} />
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <Label htmlFor="hectares" className="text-[13px] font-medium font-sans" style={{ color: t.text }}>Hectáreas</Label>
                        <Input id="hectares" type="number" step="0.01" min="0" value={formData.hectares} onChange={e => setFormData({ ...formData, hectares: e.target.value })} placeholder="¿Cuántas?" style={inputStyle} />
                      </div>
                      <div className="space-y-1.5">
                        <Label className="text-[13px] font-medium font-sans" style={{ color: t.text }}>Cultivo principal</Label>
                        <Select value={formData.cultivo} onValueChange={v => setFormData({ ...formData, cultivo: v })}>
                          <SelectTrigger style={inputStyle}><SelectValue placeholder="Seleccionar" /></SelectTrigger>
                          <SelectContent>{cultivos.map(c => (<SelectItem key={c} value={c}>{c}</SelectItem>))}</SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="message" className="text-[13px] font-medium font-sans" style={{ color: t.text }}>Mensaje</Label>
                      <Textarea
                        id="message"
                        value={formData.message}
                        onChange={e => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Cuéntanos sobre tu rancho..."
                        rows={3}
                        className="resize-none font-sans text-sm"
                        style={{ background: inputBg, borderColor: inputBorder, borderRadius: 10, color: t.text }}
                        maxLength={1000}
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 rounded-[10px] font-semibold text-primary-foreground text-[14px] font-sans transition-colors duration-200 disabled:opacity-60 bg-primary hover:bg-primary/90"
                    >
                      {isSubmitting ? (
                        <span className="flex items-center justify-center gap-2">
                          <div className="h-4 w-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                          Enviando...
                        </span>
                      ) : (
                        'Solicitar contacto →'
                      )}
                    </button>
                    <p className="text-[11px] text-center pt-0.5 font-sans" style={{ color: t.textMuted }}>
                      Al enviar, aceptas nuestra política de privacidad.
                    </p>
                  </form>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="relative py-32 md:py-48 z-10 bg-section-dark topo-lines">
        <div className="max-w-[1100px] mx-auto px-6">
          <AnimatedSection>
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-3xl md:text-[clamp(2.5rem,4vw,3.5rem)] text-section-dark-foreground mb-5 leading-[1.15]">
                Tu próxima cosecha empieza aquí
              </h2>
              <p className="text-[1.05rem] text-section-dark-foreground/60 mb-10 max-w-lg mx-auto font-sans leading-[1.8]">
                Únete a los productores que ya optimizan sus cultivos con SmartGrow.
              </p>
              <Link to="/mi-campo">
                <GlowButton size="lg" className="bg-section-dark-foreground text-section-dark hover:bg-section-dark-foreground/90">
                  Comenzar gratis
                  <ArrowRight className="h-5 w-5" />
                </GlowButton>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="py-20" style={{ background: t.text, color: t.bg }}>
        <div className="max-w-[1100px] mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-10 mb-16">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Leaf className="h-5 w-5 text-primary" strokeWidth={1.5} />
                <span className="text-lg font-serif">SmartGrow</span>
              </div>
              <p className="text-sm font-sans leading-[1.7]" style={{ opacity: 0.5 }}>Agricultura de precisión para el campo moderno.</p>
            </div>
            <div>
              <h4 className="font-sans text-[11px] font-semibold uppercase tracking-[0.15em] mb-4" style={{ opacity: 0.5 }}>Producto</h4>
              <div className="space-y-3 font-sans text-sm">
                <Link to="/pricing" className="block transition-colors duration-200" style={{ opacity: 0.6 }}>Precios</Link>
                <Link to="/mi-campo" className="block transition-colors duration-200" style={{ opacity: 0.6 }}>Dashboard</Link>
              </div>
            </div>
            <div>
              <h4 className="font-sans text-[11px] font-semibold uppercase tracking-[0.15em] mb-4" style={{ opacity: 0.5 }}>Empresa</h4>
              <div className="space-y-3 font-sans text-sm">
                <Link to="/about" className="block transition-colors duration-200" style={{ opacity: 0.6 }}>Nosotros</Link>
                <Link to="/contact" className="block transition-colors duration-200" style={{ opacity: 0.6 }}>Contacto</Link>
              </div>
            </div>
            <div>
              <h4 className="font-sans text-[11px] font-semibold uppercase tracking-[0.15em] mb-4" style={{ opacity: 0.5 }}>Legal</h4>
              <div className="space-y-3 font-sans text-sm">
                <Link to="/privacy" className="block transition-colors duration-200" style={{ opacity: 0.6 }}>Privacidad</Link>
              </div>
            </div>
          </div>
          <div className="pt-10 flex flex-col md:flex-row items-center justify-between gap-4" style={{ borderTop: `1px solid rgba(${isDark ? '240,243,245' : '0,0,0'},0.1)` }}>
            <p className="text-sm font-sans" style={{ opacity: 0.35 }}>© {new Date().getFullYear()} SmartGrow Ecosystem. Todos los derechos reservados.</p>
            <a href="https://profiles.eco/smartgrow?ref=tm" rel="noopener" target="_blank">
              <img className="opacity-25 hover:opacity-50 transition-opacity duration-200" alt=".eco profile" src="https://trust.profiles.eco/smartgrow/eco-button.svg?color=%234A5D23" style={{ maxWidth: '2.5rem' }} />
            </a>
          </div>
        </div>
      </footer>

      <FloatingContactButton />
    </div>
  );
}
