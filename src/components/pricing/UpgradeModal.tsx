import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, AlertTriangle, ArrowRight, Loader2 } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';
import { PLAN_LABELS, type PlanType } from '@/hooks/usePlan';

const PLAN_ORDER: PlanType[] = ['comunidad', 'basico', 'pro', 'cooperativa'];

interface PlanSummary {
  parcelas: string;
  indices: string;
  frecuencia: string;
  historial: string;
}

const PLAN_SUMMARIES: Record<PlanType, PlanSummary> = {
  comunidad: { parcelas: '1 parcela', indices: 'NDVI', frecuencia: 'Mensual', historial: '30 días' },
  basico: { parcelas: '5 parcelas', indices: 'NDVI + NDMI + EVI', frecuencia: 'Semanal', historial: '12 meses' },
  pro: { parcelas: '20 parcelas', indices: 'NDVI + NDMI + EVI + SAVI', frecuencia: 'Cada 5 días', historial: '3 años' },
  cooperativa: { parcelas: '100 parcelas', indices: 'NDVI + NDMI + EVI + SAVI', frecuencia: 'Cada 5 días', historial: '5 años' },
};

const PLAN_PRICE_LABELS: Record<PlanType, string> = {
  comunidad: 'gratis',
  basico: '$1,800/año',
  pro: '$3,600/año',
  cooperativa: 'cotización',
};

interface UpgradeModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  targetPlan: PlanType;
}

export function UpgradeModal({ open, onOpenChange, targetPlan }: UpgradeModalProps) {
  const { user, profile, refreshProfile } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const currentPlan = ((profile as any)?.plan as PlanType) || 'comunidad';
  const currentIdx = PLAN_ORDER.indexOf(currentPlan);
  const targetIdx = PLAN_ORDER.indexOf(targetPlan);
  const isUpgrade = targetIdx > currentIdx;

  const currentSummary = PLAN_SUMMARIES[currentPlan];
  const targetSummary = PLAN_SUMMARIES[targetPlan];

  const handleConfirm = async () => {
    if (!user) return;
    setLoading(true);
    const { error } = await supabase
      .from('profiles')
      .update({
        plan: targetPlan,
        plan_updated_at: new Date().toISOString(),
      })
      .eq('id', user.id);
    setLoading(false);

    if (error) {
      toast.error('No se pudo actualizar el plan. Intenta de nuevo.');
      return;
    }

    onOpenChange(false);
    await refreshProfile();

    // Trigger pipeline reprocessing for upgrades
    if (isUpgrade) {
      try {
        await supabase.functions.invoke('trigger-pipeline', {
          body: {
            reason: 'plan_upgrade',
            old_plan: currentPlan,
            new_plan: targetPlan,
            user_id: user.id,
          }
        });
        console.log('✅ Pipeline triggered for plan upgrade');
        toast.success(`¡Plan actualizado a ${PLAN_LABELS[targetPlan]}! Tus parcelas se están reprocesando con los nuevos análisis. Esto puede tomar hasta 30 minutos.`);
      } catch (err) {
        console.warn('⚠️ Could not trigger pipeline:', err);
        toast.success(`¡Plan actualizado a ${PLAN_LABELS[targetPlan]}! Ya puedes disfrutar de todas las funcionalidades.`);
      }
    } else {
      toast.success(`Plan cambiado a ${PLAN_LABELS[targetPlan]}.`);
    }

    navigate('/mi-campo');
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md p-0 overflow-hidden">
        {/* Header */}
        <div className="px-6 pt-6 pb-4" style={{ background: isUpgrade ? '#2d3a2d' : '#f5f5f5' }}>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-lg" style={{ color: isUpgrade ? 'white' : '#2d3a2d' }}>
              {isUpgrade ? (
                <><Sparkles className="h-5 w-5" style={{ color: '#66bb6a' }} /> Mejorar a plan {PLAN_LABELS[targetPlan]}</>
              ) : (
                <><AlertTriangle className="h-5 w-5" style={{ color: '#e07c3a' }} /> Cambiar a plan {PLAN_LABELS[targetPlan]}</>
              )}
            </DialogTitle>
            <DialogDescription style={{ color: isUpgrade ? 'rgba(255,255,255,0.6)' : '#8a7e6b' }}>
              {isUpgrade
                ? 'Desbloquea más funcionalidades para tu campo.'
                : 'Perderás acceso a algunas funcionalidades de tu plan actual.'}
            </DialogDescription>
          </DialogHeader>
        </div>

        {/* Body */}
        <div className="px-6 pb-6 pt-4 space-y-4">
          {/* Current vs new */}
          <div className="space-y-1 text-sm font-sans">
            <p className="text-muted-foreground">
              Tu plan actual: <span className="font-semibold text-foreground">{PLAN_LABELS[currentPlan]} ({PLAN_PRICE_LABELS[currentPlan]})</span>
            </p>
            <p className="text-muted-foreground">
              Nuevo plan: <span className="font-semibold text-foreground">{PLAN_LABELS[targetPlan]} ({PLAN_PRICE_LABELS[targetPlan]})</span>
            </p>
          </div>

          {/* Changes */}
          <div>
            <p className="text-sm font-semibold font-sans mb-2 text-foreground">Qué cambia:</p>
            <ul className="space-y-1.5 text-sm font-sans text-muted-foreground">
              <li>• {currentSummary.parcelas} → {targetSummary.parcelas}</li>
              <li>• {currentSummary.indices} → {targetSummary.indices}</li>
              <li>• {currentSummary.frecuencia} → {targetSummary.frecuencia}</li>
              <li>• {currentSummary.historial} → {targetSummary.historial}</li>
            </ul>
          </div>

          {/* Beta note */}
          <div className="rounded-lg p-3 text-xs font-sans" style={{ background: '#fef9c3', color: '#854d0e' }}>
            ⚠️ <strong>Nota:</strong> Por ahora el cambio de plan es inmediato y gratuito (período beta). La facturación se activará próximamente.
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-1">
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => onOpenChange(false)}
              disabled={loading}
            >
              Cancelar
            </Button>
            <Button
              className="flex-1 gap-2"
              variant={isUpgrade ? 'default' : 'secondary'}
              onClick={handleConfirm}
              disabled={loading}
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowRight className="h-4 w-4" />}
              {isUpgrade ? 'Confirmar upgrade' : 'Confirmar cambio'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
