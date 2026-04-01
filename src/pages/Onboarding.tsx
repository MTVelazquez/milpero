import { useState } from 'react';
import { countries } from '@/data/countries';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useParcelas } from '@/hooks/useParcelas';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Check, ChevronRight, MapPin, Leaf, Plus, ArrowLeft } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';
import logoMain from '@/assets/smartgrow-logo-main.png';
import MiniPolygonMap from '@/components/onboarding/MiniPolygonMap';
import OnboardingStep2 from '@/components/onboarding/OnboardingStep2';
import { useAppStore } from '@/lib/store';
import { getTheme } from '@/lib/theme';

const CULTIVOS = ['Aguacate', 'Arándano', 'Maíz', 'Fresa', 'Jitomate', 'Trigo', 'Sorgo', 'Chile', 'Otro'];

interface ParcelaForm {
  nombre: string;
  cultivo: string;
  cultivoOtro: string;
  ubicacion: string;
  geojson: any;
  areaHa: number;
  center: [number, number];
}

interface AddedParcela {
  nombre: string;
  cultivo: string;
  areaHa: number;
  ubicacion: string;
  geojson: any;
  center: [number, number];
}

export default function Onboarding() {
  const t = getTheme(useAppStore((s) => s.theme));
  const { user, profile, refreshProfile } = useAuth();
  const navigate = useNavigate();
  const { createParcela } = useParcelas();
  const [step, setStep] = useState(1);

  // Step 1 - pre-fill from profile if available
  const profileNombre = profile?.nombre?.trim() || '';
  const profileApellido = profile?.apellido?.trim() || '';
  const hasNameFromProfile = profileNombre.length > 0;
  const [nombre, setNombre] = useState(profileNombre);
  const [apellido, setApellido] = useState(profileApellido);
  const [countryCode, setCountryCode] = useState('+52');
  const [telefono, setTelefono] = useState('');
  const [empresa, setEmpresa] = useState('');
  const [saving, setSaving] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [acceptEmails, setAcceptEmails] = useState(false);

  // Step 2
  const [parcelaForm, setParcelaForm] = useState<ParcelaForm>({
    nombre: '', cultivo: '', cultivoOtro: '', ubicacion: '',
    geojson: null, areaHa: 0, center: [0, 0],
  });
  const [addedParcelas, setAddedParcelas] = useState<AddedParcela[]>([]);
  const [addingParcela, setAddingParcela] = useState(false);
  const [showParcelaForm, setShowParcelaForm] = useState(true);

  const handleStep1 = async () => {
    if (!nombre.trim()) {
      toast.error('El nombre es obligatorio');
      return;
    }
    if (!acceptTerms) {
      toast.error('Debes aceptar los términos y condiciones');
      return;
    }
    setSaving(true);
    const { error } = await supabase
      .from('profiles')
      .update({ nombre: nombre.trim(), apellido: apellido.trim() || null, telefono: telefono.trim() ? `${countryCode} ${telefono.trim()}` : null, empresa: empresa.trim() || null })
      .eq('id', user!.id);
    setSaving(false);
    if (error) {
      toast.error('Error guardando perfil');
      return;
    }
    setStep(2);
  };

  const handleAddParcela = async () => {
    const cult = parcelaForm.cultivo === 'Otro' ? parcelaForm.cultivoOtro.trim() : parcelaForm.cultivo;
    if (!parcelaForm.nombre.trim()) { toast.error('Nombre del terreno es obligatorio'); return; }
    if (!cult) { toast.error('El cultivo es obligatorio'); return; }
    if (!parcelaForm.geojson) { toast.error('Dibuja o sube el polígono de tu terreno'); return; }

    setAddingParcela(true);
    try {
      await createParcela.mutateAsync({
        nombre: parcelaForm.nombre.trim(),
        cultivo: cult || null,
        area_hectareas: parcelaForm.areaHa,
        ubicacion: parcelaForm.ubicacion.trim() || null,
        geojson: parcelaForm.geojson,
        centro_lat: parcelaForm.center[0],
        centro_lng: parcelaForm.center[1],
      });
      setAddedParcelas(prev => [...prev, {
        nombre: parcelaForm.nombre.trim(),
        cultivo: cult || 'Sin cultivo',
        areaHa: parcelaForm.areaHa,
        ubicacion: parcelaForm.ubicacion,
        geojson: parcelaForm.geojson,
        center: parcelaForm.center,
      }]);
      setParcelaForm({ nombre: '', cultivo: '', cultivoOtro: '', ubicacion: '', geojson: null, areaHa: 0, center: [0, 0] });
      setShowParcelaForm(false);
      toast.success('Terreno agregado');
    } catch {
      toast.error('Error creando terreno');
    }
    setAddingParcela(false);
  };

  const handleStep3 = async () => {
    setSaving(true);
    await supabase.from('profiles').update({ onboarding_completado: true }).eq('id', user!.id);
    await refreshProfile();
    setSaving(false);
    navigate('/dashboard', { replace: true });
  };

  const slideVariants = {
    enter: { opacity: 0, x: 40 },
    center: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -40 },
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ background: t.bg }}>
      {/* Header - hidden on step 2 (fullscreen map) */}
      {step !== 2 && (
        <>
          <div className="flex items-center justify-between px-6 py-4">
            <img src={logoMain} alt="SmartGrow" className="h-8" />
            <span className="text-[0.8rem]" style={{ color: t.textMuted }}>Paso {step} de 3</span>
          </div>

          {/* Progress dots */}
          <div className="flex justify-center gap-2 mb-8">
            {[1, 2, 3].map(s => (
              <div
                key={s}
                className={`h-2 rounded-full transition-all duration-300 ${
                  s === step ? 'w-8' : 'w-2'
                }`}
                style={{
                  background: s === step ? '#58CC02' : s < step ? 'rgba(88,204,2,0.6)' : 'rgba(88,204,2,0.2)',
                }}
              />
            ))}
          </div>
        </>
      )}

      {/* Content */}
      <div className={`flex-1 flex items-start justify-center ${step !== 2 ? 'px-4 pb-12' : ''}`}>
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.25 }}
              className="w-full max-w-lg space-y-6"
            >
               <div className="text-center mb-8">
                 {hasNameFromProfile ? (
                   <>
                     <h1 className="font-serif text-[1.8rem] mb-2" style={{ color: t.text }}>¡Hola, {profileNombre}!</h1>
                     <p className="text-[0.9rem]" style={{ color: t.textSecondary }}>Completa tu perfil para continuar</p>
                   </>
                 ) : (
                   <>
                     <h1 className="font-serif text-[1.8rem] mb-2" style={{ color: t.text }}>Bienvenido a SmartGrow</h1>
                     <p className="text-[0.9rem]" style={{ color: t.textSecondary }}>Configuremos tu cuenta en 3 pasos</p>
                   </>
                 )}
               </div>

               {!hasNameFromProfile && (
                 <>
                   <h2 className="font-serif text-[1.2rem]" style={{ color: t.text }}>Cuéntanos sobre ti</h2>
                   <div className="grid grid-cols-2 gap-4">
                     <div className="space-y-2">
                       <Label className="text-[0.85rem] font-medium" style={{ color: t.text }}>Nombre *</Label>
                       <Input
                         value={nombre}
                         onChange={e => setNombre(e.target.value)}
                         placeholder="Tu nombre"
                         className="rounded-lg"
                         style={{ background: t.pill, borderColor: t.border, color: t.text }}
                       />
                     </div>
                     <div className="space-y-2">
                       <Label className="text-[0.85rem] font-medium" style={{ color: t.text }}>Apellido</Label>
                       <Input
                         value={apellido}
                         onChange={e => setApellido(e.target.value)}
                         placeholder="Tu apellido"
                         className="rounded-lg"
                         style={{ background: t.pill, borderColor: t.border, color: t.text }}
                       />
                     </div>
                   </div>
                 </>
               )}
              <div className="space-y-2">
                <Label className="text-[0.85rem] font-medium" style={{ color: t.text }}>Teléfono (opcional)</Label>
                <div className="flex gap-2">
                  <Select value={countryCode} onValueChange={setCountryCode}>
                    <SelectTrigger className="w-[120px] rounded-lg" style={{ background: t.pill, borderColor: t.border, color: t.text }}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {countries.map(c => (
                        <SelectItem key={c.code} value={c.code}>
                          {c.flag} {c.code}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Input
                    value={telefono}
                    onChange={e => setTelefono(e.target.value)}
                    placeholder="000 000 0000"
                    className="flex-1 rounded-lg"
                    style={{ background: t.pill, borderColor: t.border, color: t.text }}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-[0.85rem] font-medium" style={{ color: t.text }}>Empresa / Rancho (opcional)</Label>
                <Input
                  value={empresa}
                  onChange={e => setEmpresa(e.target.value)}
                  placeholder="Nombre de tu empresa o rancho"
                  className="rounded-lg"
                  style={{ background: t.pill, borderColor: t.border, color: t.text }}
                />
              </div>

              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-2.5">
                  <Checkbox
                    id="accept-terms"
                    checked={acceptTerms}
                    onCheckedChange={(v) => setAcceptTerms(v === true)}
                    className="mt-0.5"
                  />
                  <label htmlFor="accept-terms" className="text-sm leading-snug cursor-pointer" style={{ color: t.textSecondary }}>
                    Acepto los{' '}
                    <a href="/privacy" target="_blank" className="underline hover:no-underline font-medium" style={{ color: '#58CC02' }}>
                      términos y condiciones
                    </a>
                  </label>
                </div>
                <div className="flex items-start gap-2.5">
                  <Checkbox
                    id="accept-emails"
                    checked={acceptEmails}
                    onCheckedChange={(v) => setAcceptEmails(v === true)}
                    className="mt-0.5"
                  />
                  <label htmlFor="accept-emails" className="text-sm leading-snug cursor-pointer" style={{ color: t.textSecondary }}>
                    Acepto recibir correos de SmartGrow con actualizaciones, noticias y novedades
                  </label>
                </div>
              </div>

              <Button onClick={handleStep1} disabled={saving || !acceptTerms} className="w-full">
                {saving ? 'Guardando...' : 'Siguiente'} <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </motion.div>
          )}

          {step === 2 && (
            <OnboardingStep2
              adding={addingParcela}
              addedParcelas={addedParcelas}
              onBack={() => setStep(1)}
              onNext={() => setStep(3)}
              onAddParcela={async (parcela) => {
                if (!parcela.nombre) { toast.error('Nombre del terreno es obligatorio'); return; }
                if (!parcela.cultivo) { toast.error('El cultivo es obligatorio'); return; }
                if (!parcela.geojson) { toast.error('Dibuja o sube el polígono de tu terreno'); return; }
                setAddingParcela(true);
                try {
                  await createParcela.mutateAsync({
                    nombre: parcela.nombre,
                    cultivo: parcela.cultivo || null,
                    area_hectareas: parcela.areaHa,
                    ubicacion: parcela.ubicacion || null,
                    geojson: parcela.geojson,
                    centro_lat: parcela.center[0],
                    centro_lng: parcela.center[1],
                  });
                  setAddedParcelas(prev => [...prev, {
                    nombre: parcela.nombre,
                    cultivo: parcela.cultivo || 'Sin cultivo',
                    areaHa: parcela.areaHa,
                    ubicacion: parcela.ubicacion,
                    geojson: parcela.geojson,
                    center: parcela.center,
                  }]);
                  toast.success('Terreno agregado');
                } catch {
                  toast.error('Error creando terreno');
                }
                setAddingParcela(false);
              }}
            />
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.25 }}
              className="w-full max-w-lg space-y-6"
            >
              <button
                onClick={() => setStep(2)}
                className="flex items-center gap-1 text-[0.82rem] transition-colors"
                style={{ color: t.textMuted }}
              >
                <ArrowLeft className="h-4 w-4" />
                Volver
              </button>
              <div className="text-center space-y-6">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full mb-4" style={{ background: 'rgba(88,204,2,0.1)' }}>
                  <Check className="h-8 w-8" style={{ color: '#58CC02' }} />
                </div>
                <h1 className="font-serif text-[1.8rem]" style={{ color: t.text }}>¡Tu campo está configurado!</h1>
                <p className="text-[0.9rem]" style={{ color: t.textSecondary }}>Resumen de tus terrenos:</p>

                <div className="space-y-3 text-left">
                  {addedParcelas.map((p, i) => (
                    <div key={i} className="flex items-center gap-3 rounded-lg px-4 py-3" style={{ background: t.card, border: `1px solid ${t.border}` }}>
                      <Leaf className="h-5 w-5" style={{ color: '#58CC02' }} />
                      <div>
                        <p className="text-[0.9rem] font-medium" style={{ color: t.text }}>{p.nombre}</p>
                        <p className="text-[0.8rem]" style={{ color: t.textMuted }}>{p.cultivo} · {p.areaHa} ha</p>
                      </div>
                    </div>
                  ))}
                </div>

                <Button onClick={handleStep3} disabled={saving} className="w-full" size="lg">
                  {saving ? 'Finalizando...' : 'Ir al Dashboard'} <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
