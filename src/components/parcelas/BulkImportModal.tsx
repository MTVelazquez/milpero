import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useParcelas } from '@/hooks/useParcelas';
import { toast } from '@/hooks/use-toast';
import { Loader2, Upload, MapPin, ArrowLeft } from 'lucide-react';
import { validateTextField, sanitizeTextInput } from '@/lib/security';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const CULTIVOS = ['Aguacate', 'Arándano', 'Maíz', 'Fresa', 'Jitomate', 'Limón', 'Café', 'Caña', 'Naranja', 'Otro'];

const POLYGON_COLORS = [
  '#E63946', '#457B9D', '#2A9D8F', '#E9C46A', '#F4A261',
  '#264653', '#A8DADC', '#6D6875', '#B5838D', '#FFB703',
];

function calculateAreaHectares(coords: number[][]): number {
  const toRad = (d: number) => (d * Math.PI) / 180;
  const R = 6371000;
  let area = 0;
  const n = coords.length;
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    const lat1 = toRad(coords[i][1]);
    const lat2 = toRad(coords[j][1]);
    const dLng = toRad(coords[j][0] - coords[i][0]);
    area += dLng * (2 + Math.sin(lat1) + Math.sin(lat2));
  }
  area = Math.abs((area * R * R) / 2);
  return Math.round((area / 10000) * 100) / 100;
}

function isDefaultName(name: string): boolean {
  return /^Parcela \d+( — .+)?$/.test(name.trim());
}

function buildDefaultName(index: number, cultivo?: string): string {
  const base = `Parcela ${index + 1}`;
  if (cultivo && cultivo !== 'Otro') return `${base} — ${cultivo}`;
  return base;
}

interface ParsedFeature {
  index: number;
  nombre: string;
  nameManuallyEdited: boolean;
  selected: boolean;
  cultivo: string;
  cultivoOtro: string;
  areaHa: number;
  center: { lat: number; lng: number };
  geometry: any;
  color: string;
}

interface BulkImportModalProps {
  open: boolean;
  onClose: () => void;
  featureCollection: any;
  planParcelaLimit?: number;
  currentParcelaCount?: number;
}

export function BulkImportModal({ open, onClose, featureCollection, planParcelaLimit, currentParcelaCount }: BulkImportModalProps) {
  const { createParcela } = useParcelas();
  const [features, setFeatures] = useState<ParsedFeature[]>([]);
  const [globalCultivo, setGlobalCultivo] = useState<string | undefined>(undefined);
  const [globalCultivoOtro, setGlobalCultivoOtro] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState<number | null>(null);
  const [clickedIndex, setClickedIndex] = useState<number | null>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<L.Map | null>(null);
  const layersRef = useRef<L.GeoJSON[]>([]);
  const cardRefs = useRef<Map<number, HTMLDivElement>>(new Map());
  const listRef = useRef<HTMLDivElement>(null);

  /* ─── Body scroll lock + ESC ─── */
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey); };
  }, [open, onClose]);

  // Parse features from GeoJSON
  useEffect(() => {
    if (!open || !featureCollection?.features?.length) return;

    const parsed: ParsedFeature[] = featureCollection.features
      .filter((f: any) => {
        const geom = f?.geometry || f;
        return geom?.type === 'Polygon' || geom?.type === 'MultiPolygon';
      })
      .map((f: any, i: number) => {
        const geom = f?.geometry || f;
        const coords = geom.type === 'Polygon' ? geom.coordinates[0] : geom.coordinates[0][0];
        const color = POLYGON_COLORS[i % POLYGON_COLORS.length];
        const featureObj = { type: 'Feature' as const, geometry: geom, properties: {} };
        const geoLayer = L.geoJSON(featureObj as any);
        const boundsCenter = geoLayer.getBounds().getCenter();
        return {
          index: i,
          nombre: `Parcela ${i + 1}`,
          nameManuallyEdited: false,
          selected: true,
          cultivo: '',
          cultivoOtro: '',
          areaHa: calculateAreaHectares(coords),
          center: { lat: boundsCenter.lat, lng: boundsCenter.lng },
          geometry: geom,
          color,
        };
      });

    setFeatures(parsed);
    setGlobalCultivo(undefined);
    setGlobalCultivoOtro('');
    setHighlightedIndex(null);
    setClickedIndex(null);
  }, [open, featureCollection]);

  // Init map and draw polygons
  useEffect(() => {
    if (!open || !mapRef.current || features.length === 0) return;

    const container = mapRef.current;

    const timer = setTimeout(() => {
      if (!container) return;

      if (mapInstance.current) { mapInstance.current.remove(); mapInstance.current = null; }
      layersRef.current = [];
      if ((container as any)._leaflet_id) delete (container as any)._leaflet_id;

      const map = L.map(container, {
        zoomControl: false, scrollWheelZoom: false, doubleClickZoom: false,
        touchZoom: false, boxZoom: false, attributionControl: false,
      });

      L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
        maxZoom: 19,
      }).addTo(map);

      L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}', {
        maxZoom: 19,
      }).addTo(map);

      const allBounds = L.latLngBounds([]);

      features.forEach((f) => {
        const layer = L.geoJSON(f.geometry, {
          style: { color: f.color, weight: 3, fillColor: f.color, fillOpacity: 0.3 },
        }).addTo(map);

        layer.on('mouseover', () => setHighlightedIndex(f.index));
        layer.on('mouseout', () => setHighlightedIndex(null));
        layer.on('click', () => {
          map.fitBounds(layer.getBounds(), { padding: [50, 50], maxZoom: 17 });
          setClickedIndex(f.index);
          scrollToCard(f.index);
          setTimeout(() => setClickedIndex(null), 2000);
        });

        const center = L.latLng(f.center.lat, f.center.lng);
        L.marker(center, {
          interactive: false,
          icon: L.divIcon({
            className: 'bulk-import-label',
            html: `<div style="
              background: ${f.color};
              color: white;
              width: 28px;
              height: 28px;
              border-radius: 50%;
              display: flex;
              align-items: center;
              justify-content: center;
              font-weight: 700;
              font-size: 13px;
              border: 2px solid white;
              box-shadow: 0 2px 6px rgba(0,0,0,0.3);
              pointer-events: none;
            ">${f.index + 1}</div>`,
            iconSize: [28, 28],
            iconAnchor: [14, 14],
          }),
        }).addTo(map);

        allBounds.extend(layer.getBounds());
        layersRef.current.push(layer);
      });

      if (allBounds.isValid()) {
        map.fitBounds(allBounds, { padding: [30, 30], maxZoom: 15 });
      }

      mapInstance.current = map;
    }, 400);

    return () => {
      clearTimeout(timer);
      if (mapInstance.current) { mapInstance.current.remove(); mapInstance.current = null; }
      layersRef.current = [];
      if ((container as any)._leaflet_id) delete (container as any)._leaflet_id;
    };
  }, [open, features.length > 0 ? features.map(f => f.color).join() : '']);

  // Highlight effect
  useEffect(() => {
    layersRef.current.forEach((layer, i) => {
      const f = features[i];
      if (!f) return;
      const isHighlighted = highlightedIndex === i;
      layer.setStyle({
        color: isHighlighted ? '#ffffff' : f.color,
        weight: isHighlighted ? 4 : 3,
        fillOpacity: isHighlighted ? 0.5 : 0.3,
      });
      if (isHighlighted) layer.bringToFront();
    });
  }, [highlightedIndex, features]);

  useEffect(() => {
    if (highlightedIndex !== null) scrollToCard(highlightedIndex);
  }, [highlightedIndex]);

  const scrollToCard = (index: number) => {
    const card = cardRefs.current.get(index);
    if (card && listRef.current) {
      card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  const handleZoomToParcela = (index: number) => {
    const map = mapInstance.current;
    const layer = layersRef.current[index];
    if (!map || !layer) return;
    map.fitBounds(layer.getBounds(), { padding: [50, 50], maxZoom: 17 });
  };

  const updateFeature = (index: number, updates: Partial<ParsedFeature>) => {
    setFeatures(prev => prev.map(f => f.index === index ? { ...f, ...updates } : f));
  };

  const handleNameChange = (index: number, value: string) => {
    updateFeature(index, { nombre: value, nameManuallyEdited: true });
  };

  const handleIndividualCultivoChange = (index: number, cultivo: string) => {
    setFeatures(prev => prev.map(f => {
      if (f.index !== index) return f;
      const updated = { ...f, cultivo };
      if (!f.nameManuallyEdited && cultivo !== 'Otro') {
        updated.nombre = buildDefaultName(index, cultivo);
      }
      return updated;
    }));
  };

  const applyGlobalCultivo = () => {
    const value = globalCultivo === 'Otro' ? globalCultivoOtro : globalCultivo;
    if (!value) return;
    setFeatures(prev => prev.map(f => {
      const updated = {
        ...f,
        cultivo: globalCultivo,
        cultivoOtro: globalCultivo === 'Otro' ? globalCultivoOtro : '',
      };
      if (!f.nameManuallyEdited) {
        updated.nombre = buildDefaultName(f.index, globalCultivo === 'Otro' ? globalCultivoOtro : globalCultivo);
      }
      return updated;
    }));
  };

  const selectedCount = features.filter(f => f.selected).length;
  const maxCanImport = planParcelaLimit != null && currentParcelaCount != null
    ? Math.max(0, planParcelaLimit - currentParcelaCount)
    : Infinity;
  const exceedsLimit = selectedCount > maxCanImport && maxCanImport !== Infinity;

  const handleImport = async () => {
    const toImport = features.filter(f => f.selected);
    if (toImport.length === 0) return;

    // Validate all names and cultivos before importing
    for (const f of toImport) {
      const cleanName = sanitizeTextInput(f.nombre);
      const nameErr = validateTextField(cleanName, `Nombre (parcela ${f.index + 1})`, { minLength: 2, maxLength: 200, required: true });
      if (nameErr) { toast({ title: 'Error', description: nameErr, variant: 'destructive' }); return; }

      const c = f.cultivo === 'Otro' ? f.cultivoOtro : f.cultivo;
      if (!c || c.trim().length === 0) {
        toast({ title: 'Falta cultivo', description: `Asigna un cultivo a "${f.nombre}"`, variant: 'destructive' });
        return;
      }
      const cultivoErr = validateTextField(sanitizeTextInput(c), `Cultivo (parcela ${f.index + 1})`, { maxLength: 100 });
      if (cultivoErr) { toast({ title: 'Error', description: cultivoErr, variant: 'destructive' }); return; }
    }

    setIsSubmitting(true);
    let successCount = 0;

    for (const f of toImport) {
      try {
        const finalCultivo = f.cultivo === 'Otro' ? sanitizeTextInput(f.cultivoOtro) : f.cultivo;
        await createParcela.mutateAsync({
          nombre: sanitizeTextInput(f.nombre),
          cultivo: finalCultivo,
          ubicacion: null,
          geojson: { type: 'Feature', geometry: f.geometry, properties: {} },
          area_hectareas: f.areaHa,
          centro_lat: f.center.lat,
          centro_lng: f.center.lng,
        });
        successCount++;
      } catch (err: any) {
        console.error(`Error importing ${f.nombre}:`, err);
      }
    }

    setIsSubmitting(false);

    if (successCount > 0) {
      toast({
        title: `${successCount} parcela${successCount > 1 ? 's' : ''} importada${successCount > 1 ? 's' : ''}`,
        description: successCount < toImport.length
          ? `${toImport.length - successCount} no se pudieron importar.`
          : 'Todas se guardaron exitosamente.',
      });
      toast({
        title: '🌱 Análisis satelital iniciado',
        description: `Se procesarán ${successCount} parcela${successCount > 1 ? 's' : ''}. Recibirás una notificación cuando estén listas.`,
      });
      onClose();
    } else {
      toast({ title: 'Error', description: 'No se pudo importar ninguna parcela.', variant: 'destructive' });
    }
  };

  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex bg-background">
      {/* ── Left sidebar panel ── */}
      <div className="relative z-10 flex flex-col w-full max-w-[420px] h-full bg-card shadow-xl border-r border-border">
        {/* Header */}
        <div className="flex items-center justify-between px-5 pt-5 pb-2 shrink-0">
          <button
            onClick={onClose}
            disabled={isSubmitting}
            className="flex items-center gap-1 text-[0.82rem] text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver
          </button>
          <span className="text-xs text-muted-foreground">
            {selectedCount}/{features.length} seleccionadas
          </span>
        </div>

        <div className="px-5 py-3 shrink-0">
          <h2 className="font-serif text-xl text-foreground font-semibold flex items-center gap-2">
            <Upload className="h-5 w-5 text-primary" />
            Importar {features.length} parcelas
          </h2>
          <p className="text-muted-foreground text-[0.8rem] mt-1">
            Revisa y edita cada parcela antes de importar.
          </p>
          {exceedsLimit && (
            <p className="text-xs text-[hsl(var(--destructive))] mt-1 font-medium">
              ⚠️ Tu plan permite hasta {planParcelaLimit} parcela{planParcelaLimit !== 1 ? 's' : ''}. Puedes seleccionar hasta {maxCanImport} más.
            </p>
          )}
        </div>

        {/* Global cultivo */}
        <div className="px-5 pb-3 shrink-0">
          <div className="flex items-end gap-3 p-3 rounded-xl bg-muted/50">
            <div className="flex-1 space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Cultivo para todas</label>
              <Select value={globalCultivo} onValueChange={setGlobalCultivo}>
                <SelectTrigger className="rounded-lg h-9 bg-muted/50 border-border">
                  <SelectValue placeholder="Selecciona cultivo" />
                </SelectTrigger>
                <SelectContent className="z-[10050]">
                  {CULTIVOS.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                </SelectContent>
              </Select>
              {globalCultivo === 'Otro' && (
                <Input
                  placeholder="Especifica el cultivo"
                  value={globalCultivoOtro}
                  onChange={e => setGlobalCultivoOtro(e.target.value)}
                  className="rounded-lg h-9 mt-1 bg-muted/50 border-border"
                />
              )}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={applyGlobalCultivo}
              disabled={!globalCultivo || (globalCultivo === 'Otro' && !globalCultivoOtro.trim())}
              className="rounded-full"
            >
              Aplicar
            </Button>
          </div>
        </div>

        {/* Scrollable feature list */}
        <div ref={listRef} className="flex-1 min-h-0 overflow-y-auto px-5 py-2 space-y-2">
          {features.map((f) => {
            const isClicked = clickedIndex === f.index;
            const isHovered = highlightedIndex === f.index;
            return (
              <div
                key={f.index}
                ref={(el) => { if (el) cardRefs.current.set(f.index, el); }}
                onMouseEnter={() => setHighlightedIndex(f.index)}
                onMouseLeave={() => setHighlightedIndex(null)}
                onClick={() => handleZoomToParcela(f.index)}
                className={`flex items-start gap-3 p-3 rounded-xl border-2 transition-all duration-200 cursor-pointer ${
                  isClicked
                    ? 'border-green-500 bg-green-500/10'
                    : isHovered
                      ? 'border-primary/40 bg-primary/5'
                      : 'border-border bg-card'
                } ${!f.selected ? 'opacity-50' : ''}`}
              >
                <Checkbox
                  checked={f.selected}
                  onCheckedChange={(checked) => updateFeature(f.index, { selected: !!checked })}
                  className="mt-1"
                  onClick={(e: React.MouseEvent) => e.stopPropagation()}
                />

                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0 mt-0.5"
                  style={{ backgroundColor: f.color }}
                >
                  {f.index + 1}
                </div>

                <div className="flex-1 min-w-0 space-y-2" onClick={(e: React.MouseEvent) => e.stopPropagation()}>
                  <div className="flex items-center gap-2">
                    <Input
                      value={f.nombre}
                      onChange={e => handleNameChange(f.index, e.target.value)}
                      className="h-8 text-sm rounded-lg font-medium flex-1"
                      disabled={!f.selected}
                    />
                    <span className="text-xs text-muted-foreground whitespace-nowrap font-mono">
                      {f.areaHa} ha
                    </span>
                  </div>
                  <Select
                    value={f.cultivo}
                    onValueChange={v => handleIndividualCultivoChange(f.index, v)}
                    disabled={!f.selected}
                  >
                    <SelectTrigger className="h-8 text-xs rounded-lg">
                      <SelectValue placeholder="Cultivo" />
                    </SelectTrigger>
                    <SelectContent className="z-[10050]">
                      {CULTIVOS.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                    </SelectContent>
                  </Select>
                  {f.cultivo === 'Otro' && (
                    <Input
                      placeholder="Especifica cultivo"
                      value={f.cultivoOtro}
                      onChange={e => updateFeature(f.index, { cultivoOtro: e.target.value })}
                      className="h-8 text-xs rounded-lg"
                      disabled={!f.selected}
                    />
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Import button at bottom */}
        <div className="px-5 py-4 border-t border-border shrink-0">
          <Button
            onClick={handleImport}
            disabled={selectedCount === 0 || isSubmitting || exceedsLimit}
            className="w-full"
            size="lg"
          >
            {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Importar {selectedCount} parcela{selectedCount !== 1 ? 's' : ''}
          </Button>
        </div>
      </div>

      {/* ── Map (fills remaining space) ── */}
      <div className="flex-1 relative">
        <div
          ref={mapRef}
          className="absolute inset-0"
          style={{ zIndex: 0 }}
        />
      </div>
    </div>,
    document.body
  );
}
