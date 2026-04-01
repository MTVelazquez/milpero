import { useState } from 'react';
import { MessageCircle, Bell, TrendingDown, CloudRain, CalendarDays, Send, CheckCircle2 } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { GlassCard } from '@/components/ui/GlassCard';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';

interface WhatsAppConfig {
  alertas_criticas: boolean;
  ndvi_drops: boolean;
  weather_warnings: boolean;
  weekly_summary: boolean;
}

const ALERT_TYPES = [
  { key: 'alertas_criticas' as const, icon: Bell, label: 'Alertas criticas', desc: 'Recibe alertas de severidad alta al instante' },
  { key: 'ndvi_drops' as const, icon: TrendingDown, label: 'Caidas de NDVI', desc: 'Aviso cuando el indice de vegetacion baje' },
  { key: 'weather_warnings' as const, icon: CloudRain, label: 'Alertas climaticas', desc: 'Heladas, lluvias fuertes, sequia' },
  { key: 'weekly_summary' as const, icon: CalendarDays, label: 'Resumen semanal', desc: 'Resumen de tu campo cada lunes' },
];

export function WhatsAppPanel() {
  const { profile } = useAuth();
  const [enabled, setEnabled] = useState(false);
  const [config, setConfig] = useState<WhatsAppConfig>({
    alertas_criticas: true,
    ndvi_drops: true,
    weather_warnings: true,
    weekly_summary: true,
  });
  const [testSent, setTestSent] = useState(false);

  const handleToggle = (key: keyof WhatsAppConfig) => {
    setConfig((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleTestMessage = async () => {
    setTestSent(true);
    toast.success('Mensaje de prueba enviado');
    setTimeout(() => setTestSent(false), 3000);
  };

  const phone = profile?.telefono || '';

  return (
    <div className="flex flex-col h-full p-5 gap-5 overflow-auto">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-emerald-500/10 flex items-center justify-center">
          <MessageCircle className="h-5 w-5 text-emerald-600" />
        </div>
        <div>
          <h2 className="text-base font-semibold text-foreground font-sans">WhatsApp</h2>
          <p className="text-xs text-muted-foreground">Recibe alertas y consulta tu campo por WhatsApp</p>
        </div>
      </div>

      {/* Enable toggle */}
      <GlassCard variant="elevated" className="p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-foreground">Activar WhatsApp</p>
            <p className="text-xs text-muted-foreground mt-0.5">
              {phone ? `Numero: ${phone}` : 'Configura tu telefono en Perfil'}
            </p>
          </div>
          <Switch checked={enabled} onCheckedChange={setEnabled} />
        </div>
      </GlassCard>

      {/* Alert type preferences */}
      {enabled && (
        <div className="space-y-3">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider px-1">
            Tipo de notificaciones
          </p>
          {ALERT_TYPES.map(({ key, icon: Icon, label, desc }) => (
            <GlassCard key={key} className="p-4 flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary/5 flex items-center justify-center shrink-0">
                <Icon className="h-4 w-4 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">{label}</p>
                <p className="text-xs text-muted-foreground">{desc}</p>
              </div>
              <Switch checked={config[key]} onCheckedChange={() => handleToggle(key)} />
            </GlassCard>
          ))}
        </div>
      )}

      {/* Test message */}
      {enabled && phone && (
        <Button
          variant="outline"
          className="gap-2 self-start"
          onClick={handleTestMessage}
          disabled={testSent}
        >
          {testSent ? (
            <><CheckCircle2 className="h-4 w-4 text-emerald-600" /> Enviado</>
          ) : (
            <><Send className="h-4 w-4" /> Enviar mensaje de prueba</>
          )}
        </Button>
      )}

      {/* Recent messages placeholder */}
      {enabled && (
        <div className="space-y-2">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider px-1">
            Mensajes recientes
          </p>
          <GlassCard className="p-4">
            <p className="text-sm text-muted-foreground text-center py-4">
              Los mensajes enviados apareceran aqui
            </p>
          </GlassCard>
        </div>
      )}
    </div>
  );
}
