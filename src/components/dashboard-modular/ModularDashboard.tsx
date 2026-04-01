import { useRef, useEffect, useState, useCallback, Fragment } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
} from "@dnd-kit/sortable";
import { useBloquesDashboard } from "@/hooks/useBloquesDashboard";
import { useVistas, type Vista } from "@/hooks/useVistas";
import { useParcelas } from "@/hooks/useParcelas";
import { useProfile } from "@/hooks/useProfile";
import { Skeleton } from "@/components/ui/skeleton";
import { useAppStore } from "@/lib/store";
import { toast } from "@/hooks/use-toast";
import { Share2, Check, Link2, Eye, Trash2, EyeOff, Flame, Zap, Target } from "lucide-react";
import { SortableBlock } from "./SortableBlock";
import { InsertDivider } from "./InsertDivider";
import { resolveBlockWidth, resolveBlockVariant, BLOCK_TYPES } from "./types";
import type { DashboardBlock as DashboardBlockType } from "./types";
import { useNarrativa } from "@/hooks/useNarrativa";
import { getGreeting } from "@/lib/narrativeEngine";
import { formatXP } from "@/lib/xpConfig";

// Block content components
import { MapaSatelitalBlock } from "./blocks/MapaSatelitalBlock";
import { IndicesResumenBlock } from "./blocks/IndicesResumenBlock";
import { GraficaTemporalBlock } from "./blocks/GraficaTemporalBlock";
import { ClimaInvernaderoBlock } from "./blocks/ClimaInvernaderoBlock";
import { GpsTractoresBlock } from "./blocks/GpsTractoresBlock";
import { ProduccionLecheBlock } from "./blocks/ProduccionLecheBlock";
import { AlertasBlock } from "./blocks/AlertasBlock";
import { TareasBlock } from "./blocks/TareasBlock";
import { WeatherBlock } from "./blocks/WeatherBlock";
import { SueloBlock } from "./blocks/SueloBlock";
import { TextoLibreBlock } from "./blocks/TextoLibreBlock";
import { SaludPlantaBlock } from "./blocks/SaludPlantaBlock";
import { MisionesBlock } from "./blocks/MisionesBlock";
import { NarrativaBlock } from "./blocks/NarrativaBlock";
import { ProgresionBlock } from "./blocks/ProgresionBlock";

function renderBlockContent(
  tipoBloque: string,
  parcelaId: string | null,
  config: Record<string, any> | null,
  callbacks: {
    onUpdateConfig?: (newConfig: Record<string, any>) => void;
    onInsertWidget?: (tipo: string) => void;
    onRemoveEmpty?: () => void;
  }
) {
  const pid = config?.parcela_id ?? parcelaId;
  const iuId = config?.integracion_usuario_id ?? null;

  switch (tipoBloque) {
    case "mapa_satelital":
      return <MapaSatelitalBlock parcelaId={pid} />;
    case "indices_resumen":
      return <IndicesResumenBlock parcelaId={pid} />;
    case "grafica_temporal":
      return <GraficaTemporalBlock parcelaId={pid} />;
    case "clima_invernadero":
      return <ClimaInvernaderoBlock parcelaId={pid} integracionUsuarioId={iuId} />;
    case "gps_tractores":
      return <GpsTractoresBlock parcelaId={pid} integracionUsuarioId={iuId} />;
    case "produccion_leche":
      return <ProduccionLecheBlock parcelaId={pid} integracionUsuarioId={iuId} />;
    case "suelo":
      return <SueloBlock parcelaId={pid} />;
    case "alertas":
      return <AlertasBlock />;
    case "tareas":
      return <TareasBlock />;
    case "weather":
      return <WeatherBlock parcelaId={pid} />;
    case "texto_libre":
      return (
        <TextoLibreBlock
          config={config}
          onSave={(nc) => callbacks.onUpdateConfig?.(nc)}
          onInsertWidget={callbacks.onInsertWidget}
          onRemoveEmpty={callbacks.onRemoveEmpty}
        />
      );
    case "salud_planta":
      return <SaludPlantaBlock parcelaId={pid} />;
    case "misiones":
      return <MisionesBlock />;
    case "narrativa":
      return <NarrativaBlock />;
    case "progresion":
      return <ProgresionBlock />;
    default:
      return (
        <p className="text-sm text-muted-foreground text-center py-8">
          Bloque no reconocido: {tipoBloque}
        </p>
      );
  }
}

// ── Group blocks into visual rows ─────────────────────────────
type BlockRow = { blocks: DashboardBlockType[] };

function groupIntoRows(blocks: DashboardBlockType[]): BlockRow[] {
  const rows: BlockRow[] = [];
  let currentRow: DashboardBlockType[] = [];
  let currentFill = 0;

  const flush = () => {
    if (currentRow.length > 0) {
      rows.push({ blocks: [...currentRow] });
      currentRow = [];
      currentFill = 0;
    }
  };

  for (const block of blocks) {
    const variant = resolveBlockVariant(block);
    const width = resolveBlockWidth(block);

    if (variant === "seamless" || width === "full") {
      flush();
      rows.push({ blocks: [block] });
    } else {
      const fill = width === "two_thirds" ? 0.667 : width === "half" ? 0.5 : 0.334;
      if (currentFill + fill > 1.01) flush();
      currentRow.push(block);
      currentFill += fill;
    }
  }
  flush();
  return rows;
}

// ── Main Component ────────────────────────────────────────────
interface ModularDashboardProps {
  vistaId?: string;
  readOnly?: boolean;
}

export default function ModularDashboard({ vistaId: vistaIdProp, readOnly }: ModularDashboardProps) {
  const { vistaId: vistaIdParam } = useParams<{ vistaId: string }>();
  const navigate = useNavigate();
  const { parcelas, isLoading: parcelasLoading } = useParcelas();
  const { profile } = useProfile();
  const { vistas, isLoading: vistasLoading, createVista, updateVista } = useVistas();
  const selectedPlotId = useAppStore((s) => s.selectedPlotId);
  const effectiveParcelaId = selectedPlotId ?? parcelas[0]?.id ?? null;

  // Resolve vista: prop > route param > first vista
  const resolvedVistaId = vistaIdProp ?? vistaIdParam ?? vistas[0]?.id ?? null;

  // Redirect /dashboard to /dashboard/:firstVistaId once vistas load
  useEffect(() => {
    if (!vistasLoading && !vistaIdProp && !vistaIdParam && vistas.length > 0) {
      navigate(`/dashboard/${vistas[0].id}`, { replace: true });
    }
  }, [vistasLoading, vistaIdProp, vistaIdParam, vistas, navigate]);

  // Auto-create default vista if user has none
  const createdRef = useRef(false);
  useEffect(() => {
    if (!vistasLoading && vistas.length === 0 && !createdRef.current) {
      createdRef.current = true;
      createVista.mutate(
        { titulo: "Mi Dashboard", emoji: "🏠" },
        {
          onSuccess: (newVista) => {
            navigate(`/dashboard/${newVista.id}`, { replace: true });
          },
        }
      );
    }
  }, [vistasLoading, vistas]);

  const {
    bloques,
    isLoading: bloquesLoading,
    insertBloqueAt,
    updateBloque,
    removeBloque,
    seedDefaultBloques,
    reorderBloques,
  } = useBloquesDashboard(effectiveParcelaId, resolvedVistaId);

  // Auto-seed blocks on first visit of a new vista
  const seededRef = useRef(false);
  const lastVistaRef = useRef(resolvedVistaId);
  if (resolvedVistaId !== lastVistaRef.current) {
    lastVistaRef.current = resolvedVistaId;
    seededRef.current = false;
  }
  useEffect(() => {
    if (!bloquesLoading && !parcelasLoading && bloques.length === 0 && !seededRef.current && resolvedVistaId) {
      // Only auto-seed for the first vista (default)
      const isFirstVista = vistas.length > 0 && vistas[0].id === resolvedVistaId;
      if (isFirstVista) {
        seededRef.current = true;
        seedDefaultBloques.mutate();
      }
    }
  }, [bloquesLoading, parcelasLoading, bloques, resolvedVistaId, vistas]);

  const visibleBloques = bloques.filter((b) => b.visible);

  // Local sort order for smooth DnD
  const [localIds, setLocalIds] = useState<string[] | null>(null);
  const prevIdsRef = useRef<string>("");

  const queryIdsKey = [...visibleBloques.map((b) => b.id)].sort().join(",");
  if (queryIdsKey !== prevIdsRef.current) {
    prevIdsRef.current = queryIdsKey;
    setLocalIds(null);
  }

  const sortedBloques = localIds
    ? localIds
        .map((id) => visibleBloques.find((b) => b.id === id))
        .filter(Boolean) as typeof visibleBloques
    : visibleBloques;

  const rows = groupIntoRows(sortedBloques);
  const existingTypes = bloques.map((b) => b.tipo_bloque);

  const getParcelaName = (block: DashboardBlockType) => {
    const pid = block.configuracion?.parcela_id ?? effectiveParcelaId;
    if (!pid) return null;
    return parcelas.find((p) => p.id === pid)?.nombre ?? null;
  };

  // ── Layout-simulation sorting strategy ──────────────────────
  const sortedBloquesRef = useRef(sortedBloques);
  sortedBloquesRef.current = sortedBloques;

  const layoutSortingStrategy = useCallback(
    ({
      activeIndex,
      index,
      rects,
      overIndex,
    }: {
      activeNodeRect: any;
      activeIndex: number;
      index: number;
      rects: { width: number; height: number; top: number; left: number }[];
      overIndex: number;
    }) => {
      const blocks = sortedBloquesRef.current;
      if (!blocks.length || !rects.length) return null;
      if (activeIndex === overIndex) return null;

      const currentRect = rects[index];
      if (!currentRect) return null;

      if (index === activeIndex) return null;

      const reordered = arrayMove([...blocks], activeIndex, overIndex);
      const newRows = groupIntoRows(reordered);

      const containerLeft = Math.min(...rects.map((r) => r.left));
      const containerRight = Math.max(...rects.map((r) => r.left + r.width));
      const containerWidth = containerRight - containerLeft;
      const hGap = 16;

      let vGap = 4;
      for (let i = 1; i < rects.length; i++) {
        const dy = rects[i].top - rects[i - 1].top;
        if (dy > 20) {
          vGap = Math.max(4, dy - rects[i - 1].height);
          break;
        }
      }

      const block = blocks[index];
      if (!block) return null;

      const startY = Math.min(...rects.map((r) => r.top));
      let y = startY;

      for (const row of newRows) {
        let x = containerLeft;
        let rowHeight = 0;

        for (const b of row.blocks) {
          const origIdx = blocks.findIndex((bl) => bl.id === b.id);
          const rect = origIdx >= 0 ? rects[origIdx] : null;
          rowHeight = Math.max(rowHeight, rect?.height ?? 170);

          if (b.id === block.id) {
            return {
              x: x - currentRect.left,
              y: y - currentRect.top,
              scaleX: 1,
              scaleY: 1,
            };
          }

          const w = resolveBlockWidth(b);
          if (w === "two_thirds") {
            x += containerWidth * 2 / 3 + hGap * 2 / 3;
          } else if (w === "half") {
            x += (containerWidth - hGap) / 2 + hGap;
          } else if (w === "third") {
            x += (containerWidth - hGap * 2) / 3 + hGap;
          }
        }

        y += rowHeight + vGap;
      }

      return null;
    },
    []
  );

  // DnD sensors & drag state
  const [isDndActive, setIsDndActive] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } })
  );

  const handleDragStart = useCallback(() => {
    setIsDndActive(true);
  }, []);

  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      setIsDndActive(false);
      const { active, over } = event;
      if (!over || active.id === over.id) return;

      const currentIds = localIds ?? visibleBloques.map((b) => b.id);
      const oldIndex = currentIds.indexOf(active.id as string);
      const newIndex = currentIds.indexOf(over.id as string);
      if (oldIndex === -1 || newIndex === -1) return;

      const newIds = arrayMove(currentIds, oldIndex, newIndex);
      setLocalIds(newIds);
      reorderBloques.mutate(newIds);
    },
    [localIds, visibleBloques, reorderBloques]
  );

  const handleDragCancel = useCallback(() => {
    setIsDndActive(false);
  }, []);

  const handleInsertAt = useCallback(
    (tipo: string, afterOrden: number, parcelaId?: string) => {
      insertBloqueAt.mutate({
        tipo_bloque: tipo,
        afterOrden,
        parcela_id: null,
        configuracion: parcelaId ? { parcela_id: parcelaId } : undefined,
      });
    },
    [insertBloqueAt]
  );

  // Current vista info
  const currentVista = vistas.find((v) => v.id === resolvedVistaId);

  // ── Editable vista title ───────────────────────────────────
  const [titleValue, setTitleValue] = useState("");
  const titleInputRef = useRef<HTMLInputElement>(null);
  const lastVistaIdForTitle = useRef<string | null>(null);

  // Sync title value when vista changes
  useEffect(() => {
    if (currentVista && currentVista.id !== lastVistaIdForTitle.current) {
      lastVistaIdForTitle.current = currentVista.id;
      setTitleValue(currentVista.titulo === "Sin título" ? "" : currentVista.titulo);
      // Auto-focus if "Sin título" (newly created)
      if (currentVista.titulo === "Sin título") {
        setTimeout(() => titleInputRef.current?.focus(), 50);
      }
    }
  }, [currentVista]);

  const handleTitleSave = useCallback(() => {
    if (!currentVista) return;
    const trimmed = titleValue.trim();
    const newTitle = trimmed || "Sin título";
    if (newTitle !== currentVista.titulo) {
      updateVista.mutate({ id: currentVista.id, titulo: newTitle });
    }
  }, [currentVista, titleValue, updateVista]);

  // ── Share button ───────────────────────────────────────────
  const [shareCopied, setShareCopied] = useState(false);

  const handleShare = useCallback(() => {
    if (!currentVista) return;

    if (currentVista.is_shared) {
      // Already shared — just copy the link
      const url = `${window.location.origin}/v/${currentVista.share_token}`;
      navigator.clipboard.writeText(url);
      setShareCopied(true);
      setTimeout(() => setShareCopied(false), 2000);
      toast({ title: "Enlace copiado", description: "El enlace ya estaba activo." });
    } else {
      // Enable sharing, then copy
      updateVista.mutate(
        { id: currentVista.id, is_shared: true },
        {
          onSuccess: (updated) => {
            const url = `${window.location.origin}/v/${updated.share_token}`;
            navigator.clipboard.writeText(url);
            setShareCopied(true);
            setTimeout(() => setShareCopied(false), 2000);
            toast({ title: "Enlace copiado", description: "Cualquiera con el enlace puede ver esta vista." });
          },
        }
      );
    }
  }, [currentVista, updateVista]);

  // Narrative greeting + gamification data
  const narrativa = useNarrativa();
  const greetingText = getGreeting();
  const userName = profile?.nombre ? `, ${profile.nombre}` : "";

  if (parcelasLoading || bloquesLoading || vistasLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-2/3 max-w-lg" />
        <div className="flex flex-col gap-4 max-w-6xl mx-auto">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-32 rounded-xl w-full" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Narrative Header */}
      <div className="mb-4 max-w-6xl mx-auto">
        <motion.div
          className="mb-2"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-1">
            <span className="text-sm font-medium text-[#1a1a1a]">
              {greetingText}
            </span>
            <span className="text-xs font-medium" style={{ color: "#aaa" }}>·</span>
            <span className="text-xs font-medium capitalize" style={{ color: "#4a4a4a" }}>
              {new Date().toLocaleDateString("es-MX", {
                weekday: "long",
                day: "numeric",
                month: "long",
              })}
            </span>
          </div>
          {/* Gamification pills */}
          <div className="flex flex-wrap items-center gap-2 mt-1.5">
            {/* Streak pill */}
            <motion.div
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold"
              style={{
                background: narrativa.racha > 0
                  ? "rgba(255,243,224,0.7)"
                  : "rgba(245,245,245,0.7)",
                backdropFilter: "blur(12px)",
                border: narrativa.racha > 0
                  ? "1px solid rgba(255,204,128,0.4)"
                  : "1px solid rgba(200,200,200,0.3)",
                color: narrativa.racha > 0 ? "#e65100" : "#9e9e9e",
              }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <Flame className="h-3 w-3" fill={narrativa.racha > 0 ? "currentColor" : "none"} />
              {narrativa.racha} {narrativa.racha === 1 ? "dia" : "dias"}
            </motion.div>

            {/* XP snapshot pill */}
            <motion.div
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold"
              style={{
                background: "rgba(232,245,233,0.7)",
                backdropFilter: "blur(12px)",
                border: "1px solid rgba(166,217,106,0.3)",
                color: "#2e7d32",
              }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <Zap className="h-3 w-3" />
              Nv.{narrativa.nivel.nivel} · {formatXP(narrativa.xp)} XP
              <div className="w-10 h-1 rounded-full bg-white/50 overflow-hidden ml-0.5">
                <div
                  className="h-full rounded-full bg-[#2e7d32]"
                  style={{ width: `${narrativa.progress * 100}%` }}
                />
              </div>
            </motion.div>

            {/* Mission status pill */}
            {narrativa.diariasTotal > 0 && (
              <motion.div
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold"
                style={{
                  background: "rgba(227,242,253,0.7)",
                  backdropFilter: "blur(12px)",
                  border: "1px solid rgba(100,181,246,0.3)",
                  color: "#1565c0",
                }}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <Target className="h-3 w-3" />
                {narrativa.diariasCompletas}/{narrativa.diariasTotal} misiones
              </motion.div>
            )}
          </div>
        </motion.div>
        {currentVista && !readOnly && (
          <div className="flex items-center gap-2 mb-4">
            <input
              ref={titleInputRef}
              value={titleValue}
              onChange={(e) => setTitleValue(e.target.value)}
              onBlur={handleTitleSave}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.currentTarget.blur();
                }
              }}
              placeholder="Sin título"
              className="w-full text-3xl font-serif font-bold text-[#1a1a1a] bg-transparent outline-none placeholder:text-[#ccc] border-none flex-1 min-w-0"
            />
            <button
              onClick={handleShare}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 shrink-0"
              style={{
                background: shareCopied ? "#e8f5e9" : "white",
                color: shareCopied ? "#2e7d32" : "#4a4a4a",
                border: shareCopied ? "1px solid #a6d96a" : "1px solid #e0e0e0",
                boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
              }}
            >
              {shareCopied ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  Copiado
                </>
              ) : (
                <>
                  <Share2 className="h-3.5 w-3.5" />
                  Compartir
                </>
              )}
            </button>
          </div>
        )}
        {currentVista && readOnly && (
          <h1 className="text-3xl font-serif font-bold text-[#1a1a1a] mb-4">
            {currentVista.titulo}
          </h1>
        )}
      </div>

      {/* Document layout with DnD */}
      <DndContext sensors={readOnly ? undefined : sensors} collisionDetection={closestCenter} onDragStart={handleDragStart} onDragEnd={handleDragEnd} onDragCancel={handleDragCancel}>
        <SortableContext
          items={sortedBloques.map((b) => b.id)}
          strategy={layoutSortingStrategy}
        >
          <div className={`flex flex-col gap-1 max-w-6xl mx-auto${isDndActive ? " [&_.block-content]:pointer-events-none" : ""}`}>
            {rows.map((row, rowIdx) => {
              const prevRow = rows[rowIdx - 1];
              const lastPrev = prevRow?.blocks[prevRow.blocks.length - 1];
              const dividerAfterOrden = lastPrev?.orden ?? -1;

              return (
                <Fragment key={row.blocks[0].id}>
                  {!readOnly && (
                    <InsertDivider
                      existingTypes={existingTypes}
                      parcelas={parcelas}
                      onInsert={(tipo, pid) => handleInsertAt(tipo, dividerAfterOrden, pid)}
                    />
                  )}

                  {row.blocks.length === 1 ? (
                    <SortableBlock
                      block={row.blocks[0]}
                      onUpdate={(u) => updateBloque.mutate({ id: row.blocks[0].id, ...u })}
                      onRemove={() => removeBloque.mutate(row.blocks[0].id)}
                      parcelaName={getParcelaName(row.blocks[0])}
                    >
                      {renderBlockContent(
                        row.blocks[0].tipo_bloque,
                        effectiveParcelaId,
                        row.blocks[0].configuracion,
                        {
                          onUpdateConfig: (nc) =>
                            updateBloque.mutate({ id: row.blocks[0].id, configuracion: nc }),
                          onInsertWidget: (tipo) =>
                            handleInsertAt(tipo, row.blocks[0].orden),
                          onRemoveEmpty:
                            sortedBloques.length > 1
                              ? () => removeBloque.mutate(row.blocks[0].id)
                              : undefined,
                        }
                      )}
                    </SortableBlock>
                  ) : (
                    <div className="flex flex-wrap gap-4">
                      {row.blocks.map((block) => (
                        <SortableBlock
                          key={block.id}
                          block={block}
                          onUpdate={(u) => updateBloque.mutate({ id: block.id, ...u })}
                          onRemove={() => removeBloque.mutate(block.id)}
                          parcelaName={getParcelaName(block)}
                        >
                          {renderBlockContent(
                            block.tipo_bloque,
                            effectiveParcelaId,
                            block.configuracion,
                            {
                              onUpdateConfig: (nc) =>
                                updateBloque.mutate({ id: block.id, configuracion: nc }),
                              onInsertWidget: (tipo) =>
                                handleInsertAt(tipo, block.orden),
                            }
                          )}
                        </SortableBlock>
                      ))}
                    </div>
                  )}
                </Fragment>
              );
            })}

            {/* Trailing divider */}
            {!readOnly && (
              <InsertDivider
                existingTypes={existingTypes}
                parcelas={parcelas}
                onInsert={(tipo, pid) => {
                  const last = sortedBloques[sortedBloques.length - 1];
                  handleInsertAt(tipo, last?.orden ?? -1, pid);
                }}
              />
            )}
          </div>
        </SortableContext>
      </DndContext>

      {/* Empty state */}
      {sortedBloques.length === 0 && (
        <div className="text-center py-16 max-w-6xl mx-auto">
          <p className="text-lg font-serif font-bold text-[#1a1a1a] mb-2">
            {readOnly ? "Esta vista esta vacia" : "Tu dashboard esta vacio"}
          </p>
          {!readOnly && (
            <p className="text-sm mb-4" style={{ color: "#4a4a4a" }}>
              Usa el boton + para agregar bloques, o escribe / en un bloque de texto para insertar widgets.
            </p>
          )}
        </div>
      )}

      {/* Hidden blocks */}
      {!readOnly && bloques.filter((b) => !b.visible).length > 0 && (
        <div className="max-w-6xl mx-auto mt-6">
          <div className="flex items-center gap-2 mb-2 px-1">
            <EyeOff className="h-3.5 w-3.5 text-muted-foreground" />
            <p className="text-xs font-medium text-muted-foreground">
              Bloques ocultos ({bloques.filter((b) => !b.visible).length})
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {bloques
              .filter((b) => !b.visible)
              .map((block) => {
                const typeDef = BLOCK_TYPES[block.tipo_bloque];
                const Icon = typeDef?.icon;
                return (
                  <div
                    key={block.id}
                    className="flex items-center gap-2 rounded-lg border border-dashed border-[#e8f5e9] bg-white px-3 py-2"
                  >
                    {Icon && <Icon className="h-3.5 w-3.5 text-muted-foreground" strokeWidth={1.5} />}
                    <span className="text-xs text-[#4a4a4a]">
                      {typeDef?.label ?? block.tipo_bloque}
                    </span>
                    <button
                      onClick={() => updateBloque.mutate({ id: block.id, visible: true })}
                      className="h-5 w-5 flex items-center justify-center rounded hover:bg-[#e8f5e9] transition-colors"
                      title="Mostrar"
                    >
                      <Eye className="h-3 w-3 text-[#2e7d32]" />
                    </button>
                    <button
                      onClick={() => removeBloque.mutate(block.id)}
                      className="h-5 w-5 flex items-center justify-center rounded hover:bg-red-50 transition-colors"
                      title="Eliminar"
                    >
                      <Trash2 className="h-3 w-3 text-destructive" />
                    </button>
                  </div>
                );
              })}
          </div>
        </div>
      )}
    </div>
  );
}
