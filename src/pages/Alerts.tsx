import { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { AlertTriangle, CheckCircle2, Clock, Info, ExternalLink, ChevronDown, Trash2, Zap, Target } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { useAlertas, type Alerta } from '@/hooks/useAlertas';
import { useParcelas } from '@/hooks/useParcelas';
import { Skeleton } from '@/components/ui/skeleton';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { GridHeatmapMap } from '@/components/alerts/GridHeatmapMap';
import { supabase } from '@/integrations/supabase/client';
import { toScore } from '@/config/indexConfig';
import { useGamificacion } from '@/contexts/GamificacionContext';
import { useMisiones } from '@/hooks/useMisiones';
import { useMinijuegos, mapAlertToGame } from '@/hooks/useMinijuegos';
import { useEconomia } from '@/hooks/useEconomia';
import { getAlertNarrative } from '@/lib/narrativeEngine';
import { HealthPlant } from '@/components/gamificacion/HealthPlant';
import { MiniGameModal } from '@/components/minijuegos/MiniGameModal';
import { Gamepad2 } from 'lucide-react';
import type { MiniGameType, MiniGameResult } from '@/types/gamificacion';
import { useAppStore } from '@/lib/store';
import { getTheme, type ThemeColors } from '@/lib/theme';
import { BRAND, ALERT_SEVERITY, SPACING, DIMENSIONS, TYPOGRAPHY, SHADOWS, ANIMATION } from '@/lib/tokens';

type FilterType = 'all' | 'alta' | 'media' | 'resueltas';

const severityIcons: Record<string, { icon: typeof AlertTriangle; color: string }> = {
  alta: { icon: AlertTriangle, color: '#c62828' },
  critica: { icon: AlertTriangle, color: '#c62828' },
  media: { icon: AlertTriangle, color: '#b8860b' },
  baja: { icon: Info, color: '#1565c0' },
};

interface AlertaGroupByParcela {
  parcela_id: string;
  parcela_nombre: string;
  alertas: Alerta[];
  maxSeveridad: string;
}

function groupByParcela(alertas: Alerta[], parcelas: { id: string; nombre: string }[]): AlertaGroupByParcela[] {
  const nameMap = new Map(parcelas.map(p => [p.id, p.nombre]));
  const map = new Map<string, Alerta[]>();
  for (const a of alertas) {
    const key = a.parcela_id || a.id;
    const list = map.get(key) || [];
    list.push(a);
    map.set(key, list);
  }
  const sevOrder: Record<string, number> = { alta: 0, critica: 0, media: 1, baja: 2 };
  const groups: AlertaGroupByParcela[] = [];
  for (const [pid, als] of map.entries()) {
    const maxSev = als.reduce((best, a) => (sevOrder[a.severidad] ?? 2) < (sevOrder[best] ?? 2) ? a.severidad : best, 'baja');
    groups.push({
      parcela_id: pid,
      parcela_nombre: nameMap.get(pid) || als[0]?.titulo || 'Parcela',
      alertas: als,
      maxSeveridad: maxSev,
    });
  }
  groups.sort((a, b) => (sevOrder[a.maxSeveridad] ?? 2) - (sevOrder[b.maxSeveridad] ?? 2));
  return groups;
}

/* ── Grouped Parcela Card ─── */
function ParcelaAlertCard({
  group,
  onAcknowledge,
  parcela,
  dimmed,
  gridSignedUrl,
  theme: t,
}: {
  group: AlertaGroupByParcela;
  onAcknowledge: (id: string) => void;
  parcela?: { geojson: any; centro_lat: number | null; centro_lng: number | null; area_hectareas: number | null };
  dimmed?: boolean;
  gridSignedUrl?: string | null;
  theme: ThemeColors;
}) {
  const navigate = useNavigate();
  const hasMapData = parcela && parcela.geojson;
  const { color: headerColor } = severityIcons[group.maxSeveridad] ?? severityIcons.media;
  const firstAlert = group.alertas[0];
  const meta = firstAlert?.metadata;
  const indice = meta?.indice === 'ndwi' ? 'ndmi' : (meta?.indice || 'ndvi');

  return (
    <div
      className="alert-row px-5 py-5 transition-colors duration-200"
      style={{ borderLeft: `3px solid ${headerColor}`, opacity: dimmed ? 0.5 : 1 }}
    >
      <div className="flex items-start gap-4">
        <div className="flex-1 min-w-0">
          <h3 className="font-serif font-bold text-[0.95rem] leading-snug mb-2" style={{ color: t.text }}>
            {group.parcela_nombre} — {group.alertas.length} {group.alertas.length === 1 ? 'problema activo' : 'problemas activos'}
          </h3>

          <div className="space-y-3">
            {group.alertas.map(alert => {
              const { icon: IconComp, color } = severityIcons[alert.severidad] ?? severityIcons.media;
              const alertMeta = alert.metadata;
              const alertIndice = alertMeta?.indice === 'ndwi' ? 'ndmi' : (alertMeta?.indice || 'ndvi');
              const valor = alertMeta?.valor_promedio;
              const score = valor != null ? toScore(alertIndice, valor) : null;

              return (
                <div key={alert.id} id={`alert-row-${alert.id}`} className="pl-1">
                  <div className="flex items-start gap-2">
                    <IconComp className="h-4 w-4 flex-shrink-0 mt-0.5" style={{ color }} strokeWidth={2} />
                    <div className="flex-1 min-w-0">
                      <p className="text-[0.85rem] font-medium leading-snug" style={{ color: t.text }}>
                        {alert.titulo}
                        {score != null && ` (${score}/100)`}
                        {alert.veces_detectado > 1 && (
                          <span className="ml-1.5 inline-flex items-center justify-center rounded-full px-1.5 py-0.5 text-[0.65rem] font-bold" style={{ backgroundColor: `${BRAND.orange}26`, color: BRAND.orange }}>
                            {alert.veces_detectado}x
                          </span>
                        )}
                      </p>
                      {alert.descripcion && (
                        <p className="text-xs mt-0.5 mb-2" style={{ color: t.textMuted }}>{alert.descripcion}</p>
                      )}
                      {!alert.resuelta && (
                        <div className="flex items-center gap-3 flex-wrap">
                          <button
                            onClick={() => navigate(`/remote-sensing?parcela=${alert.parcela_id}&indice=${alertIndice}&alerta=${alert.id}`)}
                            className="text-xs font-medium hover:underline inline-flex items-center gap-1"
                            style={{ color: BRAND.green }}
                          >
                            Ver en mapa <ExternalLink className="h-3 w-3" />
                          </button>
                          <Button
                            variant="outline" size="sm"
                            onClick={(e) => { e.stopPropagation(); onAcknowledge(alert.id); }}
                            className="shrink-0 font-sans font-medium text-[0.75rem] rounded-lg px-3 py-1"
                            style={{ borderColor: t.border, color: t.textSecondary }}
                          >
                            Marcar resuelta
                          </Button>
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                            style={{ background: `${BRAND.green}26`, color: BRAND.green }}>
                            +15 XP
                          </span>
                        </div>
                      )}
                      {!alert.resuelta && (
                        <div className="mt-2">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              const gameType = mapAlertToGame(alert);
                              setMiniGameAlert({ id: alert.id, titulo: alert.titulo, tipo: gameType });
                            }}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-white transition-all hover:scale-[1.02]"
                            style={{ background: 'linear-gradient(135deg, #4caf50, #2e7d32)' }}
                          >
                            <Gamepad2 className="h-3.5 w-3.5" />
                            Resolver con mini-juego (+50-100 XP · 🪙)
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {hasMapData && gridSignedUrl && (
          <div className="shrink-0 hidden sm:block" style={{ width: 150 }}>
            <GridHeatmapMap
              geojson={parcela!.geojson}
              gridUrl={gridSignedUrl}
              indice={indice}
              height={150}
              areaHectareas={parcela!.area_hectareas ?? undefined}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default function Alerts() {
  const t = getTheme(useAppStore((s) => s.theme));
  const navigate = useNavigate();
  const { alertasActivas, alertasResueltas, isLoading, acknowledgeAlerta } = useAlertas();
  const { parcelas } = useParcelas();
  const { awardXP, awardCoins } = useGamificacion();
  const { saveResult } = useMinijuegos();
  const { gainCorazones } = useEconomia();
  const [filter, setFilter] = useState<FilterType>('all');
  const [resolvedOpen, setResolvedOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [miniGameAlert, setMiniGameAlert] = useState<{ id: string; titulo: string; tipo: MiniGameType } | null>(null);

  const [gridUrls, setGridUrls] = useState<Record<string, string>>({});

  const parcelaMap = new Map(parcelas.map(p => [p.id, p]));

  const activeGroups = useMemo(() => groupByParcela(alertasActivas, parcelas), [alertasActivas, parcelas]);
  const resolvedGroups = useMemo(() => groupByParcela(alertasResueltas, parcelas), [alertasResueltas, parcelas]);

  // Fetch grid signed URLs for each parcela with alerts
  const allAlertParcelaIds = useMemo(() => {
    return [...new Set([...alertasActivas, ...alertasResueltas].map(a => a.parcela_id).filter(Boolean))] as string[];
  }, [alertasActivas, alertasResueltas]);

  const alertIndiceByParcela = useMemo(() => {
    const map: Record<string, string> = {};
    for (const a of [...alertasActivas, ...alertasResueltas]) {
      if (a.parcela_id && !map[a.parcela_id]) {
        const ind = a.metadata?.indice === 'ndwi' ? 'ndmi' : (a.metadata?.indice || 'ndvi');
        map[a.parcela_id] = ind;
      }
    }
    return map;
  }, [alertasActivas, alertasResueltas]);

  const parcelaIdsKey = allAlertParcelaIds.join(',');

  useEffect(() => {
    if (allAlertParcelaIds.length === 0) return;

    (async () => {
      const urls: Record<string, string> = {};
      await Promise.all(allAlertParcelaIds.map(async (pid) => {
        try {
          const { data } = await supabase
            .from('analisis_satelital')
            .select('metadata')
            .eq('parcela_id', pid)
            .order('fecha_captura', { ascending: false })
            .limit(1)
            .single();
          if (!data?.metadata) return;
          const parsed = typeof data.metadata === 'string' ? JSON.parse(data.metadata) : data.metadata;
          const indice = alertIndiceByParcela[pid] || 'ndvi';
          const gridPublicUrl = parsed?.grids?.[indice] as string | undefined;
          if (!gridPublicUrl) return;
          let storagePath = gridPublicUrl;
          if (gridPublicUrl.includes('/analisis-satelital/')) {
            storagePath = gridPublicUrl.split('/analisis-satelital/')[1];
          }
          const { data: signed } = await supabase.storage
            .from('analisis-satelital')
            .createSignedUrl(storagePath, 3600);
          if (signed?.signedUrl) urls[pid] = signed.signedUrl;
        } catch {}
      }));
      setGridUrls(urls);
    })();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [parcelaIdsKey]);

  const filteredGroups = useMemo(() => {
    if (filter === 'resueltas') return [];
    if (filter === 'all') return activeGroups;
    return activeGroups
      .map(g => ({ ...g, alertas: g.alertas.filter(a => a.severidad === filter) }))
      .filter(g => g.alertas.length > 0);
  }, [activeGroups, filter]);

  const handleAcknowledge = (alertId: string) => {
    acknowledgeAlerta.mutate(alertId, {
      onSuccess: () => toast({ title: "Alerta resuelta", description: "La alerta ha sido marcada como resuelta." }),
    });
  };

  const filterOptions: { key: FilterType; label: string }[] = [
    { key: 'all', label: `Todas (${activeGroups.length} parcelas)` },
    { key: 'alta', label: `Críticas` },
    { key: 'media', label: `Atención` },
    { key: 'resueltas', label: `Resueltas (${alertasResueltas.length})` },
  ];

  return (
    <div className="space-y-6" ref={containerRef}>
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="text-[1.8rem] font-serif font-bold leading-tight" style={{ color: t.text }}>Alertas</h1>
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
              style={{ background: `${BRAND.green}26`, color: BRAND.green }}>
              +15 XP por alerta
            </span>
          </div>
          <p className="font-sans text-[0.9rem]" style={{ color: t.textSecondary }}>Alertas basadas en analisis satelital</p>
        </div>
        {activeGroups.length > 0 && (
          <div className="h-6 w-6 rounded-full flex items-center justify-center text-[0.75rem] font-bold text-white" style={{ backgroundColor: ALERT_SEVERITY.alta }}>
            {activeGroups.length}
          </div>
        )}
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map(i => <Skeleton key={i} className="h-24 rounded-xl" />)}
        </div>
      ) : (
        <>
          <div className="flex gap-2 flex-wrap">
            {filterOptions.map((f) => (
              <Button
                key={f.key}
                variant={filter === f.key ? (f.key === 'alta' ? 'destructive' : f.key === 'all' ? 'default' : 'secondary') : 'outline'}
                size="sm"
                onClick={() => setFilter(f.key)}
                className="font-medium font-sans"
              >
                {f.label}
              </Button>
            ))}
          </div>

          {filter !== 'resueltas' && (
            <div className="overflow-hidden"
              style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: DIMENSIONS.borderRadius }}>
              {filteredGroups.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16">
                  <HealthPlant ndvi={0.8} size={80} showLabel={false} />
                  <h2 className="text-2xl font-serif font-bold mb-2 mt-2" style={{ color: t.text }}>
                    {filter === 'all' ? 'Todo en orden!' : 'Sin alertas'}
                  </h2>
                  <p className="font-sans text-sm" style={{ color: t.textSecondary }}>
                    {filter === 'all' ? 'Tu campo esta saludable. No hay alertas activas.' : `No hay alertas de tipo ${filter === 'alta' ? 'critico' : 'atencion'}.`}
                  </p>
                </div>
              ) : (
                filteredGroups.map((group, i) => (
                  <motion.div
                    key={group.parcela_id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: ANIMATION.normal / 1000, delay: i * 0.03, ease: [0.16, 1, 0.3, 1] }}
                    style={{ borderBottom: `1px solid ${t.border}` }}
                  >
                    <ParcelaAlertCard
                      group={group}
                      onAcknowledge={handleAcknowledge}
                      parcela={parcelaMap.get(group.parcela_id) as any}
                      gridSignedUrl={gridUrls[group.parcela_id]}
                      theme={t}
                    />
                  </motion.div>
                ))
              )}
            </div>
          )}

          {filter === 'resueltas' && (
            <div className="overflow-hidden"
              style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: DIMENSIONS.borderRadius }}>
              {alertasResueltas.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-24">
                  <Clock className="h-20 w-20 mb-6" style={{ color: t.textMuted }} strokeWidth={1.5} />
                  <h2 className="text-2xl font-serif font-bold mb-2" style={{ color: t.textMuted }}>Sin alertas resueltas</h2>
                  <p className="font-sans" style={{ color: t.textSecondary }}>Las alertas que marques como resueltas aparecerán aquí.</p>
                </div>
              ) : (
                resolvedGroups.map((group) => (
                  <div key={group.parcela_id} style={{ borderBottom: `1px solid ${t.border}` }}>
                    <ParcelaAlertCard
                      group={group}
                      onAcknowledge={handleAcknowledge}
                      parcela={parcelaMap.get(group.parcela_id) as any}
                      gridSignedUrl={gridUrls[group.parcela_id]}
                      dimmed
                      theme={t}
                    />
                  </div>
                ))
              )}
            </div>
          )}

          {filter !== 'resueltas' && alertasResueltas.length > 0 && (
            <Collapsible open={resolvedOpen} onOpenChange={setResolvedOpen}>
              <CollapsibleTrigger className="flex items-center gap-2 text-sm font-medium transition-colors w-full py-2"
                style={{ color: t.textMuted }}>
                <ChevronDown className={`h-4 w-4 transition-transform ${resolvedOpen ? 'rotate-180' : ''}`} />
                Alertas resueltas ({alertasResueltas.length})
              </CollapsibleTrigger>
              <CollapsibleContent>
                <div className="overflow-hidden mt-2"
                  style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: DIMENSIONS.borderRadius }}>
                  {resolvedGroups.map((group) => (
                    <div key={group.parcela_id} style={{ borderBottom: `1px solid ${t.border}` }}>
                      <ParcelaAlertCard
                        group={group}
                        onAcknowledge={handleAcknowledge}
                        parcela={parcelaMap.get(group.parcela_id) as any}
                        gridSignedUrl={gridUrls[group.parcela_id]}
                        dimmed
                        theme={t}
                      />
                    </div>
                  ))}
                </div>
              </CollapsibleContent>
            </Collapsible>
          )}
        </>
      )}

      {/* Mini-game modal */}
      {miniGameAlert && (
        <MiniGameModal
          tipo={miniGameAlert.tipo}
          alertTitle={miniGameAlert.titulo}
          onComplete={async (result: MiniGameResult) => {
            // Resolve the alert
            acknowledgeAlerta.mutate(miniGameAlert.id);
            // Award XP + coins
            const sourceKey = `minijuego_${miniGameAlert.tipo}` as any;
            await awardXP(sourceKey, result.xpGanado);
            if (result.monedasGanadas > 0) await awardCoins(result.monedasGanadas);
            // Gain a heart for playing
            gainCorazones.mutate(1);
            // Save result
            saveResult.mutate({
              alerta_id: miniGameAlert.id,
              tipo_juego: miniGameAlert.tipo,
              puntuacion: result.puntuacion,
              xp_ganado: result.xpGanado,
              monedas_ganadas: result.monedasGanadas,
              tiempo_ms: result.tiempoMs,
            });
            setMiniGameAlert(null);
            toast({
              title: `🎮 Mini-juego completado!`,
              description: `+${result.xpGanado} XP · 🪙 +${result.monedasGanadas} · ❤️ +1`,
            });
          }}
          onCancel={() => setMiniGameAlert(null)}
        />
      )}
    </div>
  );
}
