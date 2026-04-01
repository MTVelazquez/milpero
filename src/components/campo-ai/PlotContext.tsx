import { Droplet, Thermometer, TrendingUp, AlertTriangle, MapPin } from 'lucide-react';
import { GlassCard } from '@/components/ui/GlassCard';
import { useParcelas } from '@/hooks/useParcelas';
import { useAnalisisSatelital } from '@/hooks/useAnalisisSatelital';
import { useAlertas } from '@/hooks/useAlertas';
import { useAppStore } from '@/lib/store';

export function PlotContext() {
  const { selectedPlotId } = useAppStore();
  const { parcelas } = useParcelas();
  const { analisis } = useAnalisisSatelital(selectedPlotId || '');
  const { alertas } = useAlertas();

  const parcela = parcelas.find((p) => p.id === selectedPlotId);
  const latestAnalisis = analisis?.[0];
  const activeAlerts = alertas.filter((a) => !a.reconocida && a.parcela_id === selectedPlotId);

  const ndvi = latestAnalisis?.ndvi_promedio ?? null;
  const ndwiRaw = latestAnalisis?.metadata
    ? (() => {
        try {
          const meta = typeof latestAnalisis.metadata === 'string' ? JSON.parse(latestAnalisis.metadata) : latestAnalisis.metadata;
          return meta?.ndwi_promedio ?? null;
        } catch { return null; }
      })()
    : null;

  return (
    <div className="p-4 space-y-3 overflow-auto">
      {/* Parcela info */}
      <div className="flex items-center gap-2 px-1">
        <MapPin className="h-4 w-4 text-primary" />
        <span className="text-sm font-semibold text-foreground font-sans truncate">
          {parcela?.nombre || 'Selecciona parcela'}
        </span>
      </div>

      {!parcela && (
        <p className="text-xs text-muted-foreground px-1">
          Selecciona una parcela en la barra lateral para ver el contexto.
        </p>
      )}

      {parcela && (
        <>
          {/* Metrics */}
          <div className="grid grid-cols-2 gap-2">
            <GlassCard className="p-3">
              <div className="flex items-center gap-1.5 mb-1">
                <TrendingUp className="h-3 w-3 text-primary" />
                <p className="text-[10px] font-medium text-muted-foreground uppercase">NDVI</p>
              </div>
              <p className="text-lg font-bold text-foreground font-data">
                {ndvi != null ? ndvi.toFixed(2) : '--'}
              </p>
            </GlassCard>
            <GlassCard className="p-3">
              <div className="flex items-center gap-1.5 mb-1">
                <Droplet className="h-3 w-3 text-blue-500" />
                <p className="text-[10px] font-medium text-muted-foreground uppercase">NDWI</p>
              </div>
              <p className="text-lg font-bold text-foreground font-data">
                {ndwiRaw != null ? Number(ndwiRaw).toFixed(2) : '--'}
              </p>
            </GlassCard>
          </div>

          {/* Active alerts */}
          {activeAlerts.length > 0 && (
            <div className="space-y-2">
              <p className="text-[10px] font-medium text-muted-foreground uppercase px-1">
                Alertas activas ({activeAlerts.length})
              </p>
              {activeAlerts.slice(0, 3).map((alert) => (
                <GlassCard key={alert.id} variant="warning" className="p-3 flex items-start gap-2">
                  <AlertTriangle className="h-3.5 w-3.5 text-sg-danger shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-foreground truncate">{alert.titulo}</p>
                    <p className="text-[10px] text-muted-foreground capitalize">{alert.severidad}</p>
                  </div>
                </GlassCard>
              ))}
            </div>
          )}

          {/* Crop info */}
          <div className="px-1 space-y-1">
            <p className="text-[10px] font-medium text-muted-foreground uppercase">Detalles</p>
            <p className="text-xs text-foreground">
              {parcela.cultivo || 'Sin cultivo'} — {parcela.area_hectareas?.toFixed(1) || '?'} ha
            </p>
          </div>
        </>
      )}
    </div>
  );
}
