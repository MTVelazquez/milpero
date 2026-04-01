import { useState, useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { useParcelas, Parcela } from '@/hooks/useParcelas';
import { toast } from '@/hooks/use-toast';
import { Loader2, Search, MapPin, Upload, X, Leaf, ArrowLeft } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { validateGeoJSONFile, validateGeoJSONContent, validateTextField, sanitizeTextInput } from '@/lib/security';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet-draw';
import 'leaflet-draw/dist/leaflet.draw.css';

/* ─── Constants ─── */
const CULTIVOS = ['Aguacate', 'Arándano', 'Maíz', 'Fresa', 'Jitomate', 'Limón', 'Café', 'Caña', 'Otro'];
const MEXICO_CENTER: [number, number] = [23.6345, -102.5528];
const POLYGON_STYLE = { color: '#C4724E', weight: 3, fillColor: '#C4724E', fillOpacity: 0.25 };

/* ─── Helpers ─── */
function calcAreaHa(coords: number[][]): number {
  const toRad = (d: number) => (d * Math.PI) / 180;
  const R = 6371000;
  let area = 0;
  for (let i = 0; i < coords.length; i++) {
    const j = (i + 1) % coords.length;
    area += toRad(coords[j][0] - coords[i][0]) * (2 + Math.sin(toRad(coords[i][1])) + Math.sin(toRad(coords[j][1])));
  }
  return Math.round((Math.abs((area * R * R) / 2) / 10000) * 100) / 100;
}

function centroid(geo: any): { lat: number; lng: number } | null {
  const coords = geo?.geometry?.coordinates?.[0];
  if (!coords?.length) return null;
  const lng = coords.reduce((s: number, c: number[]) => s + c[0], 0) / coords.length;
  const lat = coords.reduce((s: number, c: number[]) => s + c[1], 0) / coords.length;
  return { lat, lng };
}

async function reverseGeo(lat: number, lng: number): Promise<string> {
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json&accept-language=es&zoom=10`,
      { headers: { 'User-Agent': 'SmartGrow/1.0' } }
    );
    const data = await res.json();
    const parts = [data.address?.city || data.address?.town || data.address?.village, data.address?.state].filter(Boolean);
    return parts.join(', ') || data.display_name?.split(',').slice(0, 2).join(',').trim() || '';
  } catch { return ''; }
}

async function forwardGeo(query: string): Promise<Array<{ label: string; lat: number; lng: number }>> {
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&countrycodes=mx&accept-language=es&limit=5`,
      { headers: { 'User-Agent': 'SmartGrow/1.0' } }
    );
    const data = await res.json();
    return data.map((r: any) => ({ label: r.display_name, lat: parseFloat(r.lat), lng: parseFloat(r.lon) }));
  } catch { return []; }
}

/* ─── Props ─── */
interface AddEditParcelaModalProps {
  open: boolean;
  onClose: () => void;
  parcela?: Parcela | null;
  onMultiFeatureDetected?: (fc: any) => void;
}

/* ═══════════════════════════════════════════════════════════
   COMPONENT — Onboarding-style full-screen layout
   ═══════════════════════════════════════════════════════════ */
export function AddEditParcelaModal({ open, onClose, parcela, onMultiFeatureDetected }: AddEditParcelaModalProps) {
  const { createParcela, updateParcela } = useParcelas();
  const isEditing = !!parcela;

  // Form state
  const [nombre, setNombre] = useState('');
  const [cultivo, setCultivo] = useState<string | undefined>(undefined);
  const [cultivoOtro, setCultivoOtro] = useState('');
  const [ubicacion, setUbicacion] = useState('');
  const [geojson, setGeojson] = useState<any>(null);
  const [areaHa, setAreaHa] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Search state
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState<Array<{ label: string; lat: number; lng: number }>>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Refs
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const drawnItemsRef = useRef<L.FeatureGroup | null>(null);
  const searchTimer = useRef<ReturnType<typeof setTimeout>>();

  /* ─── Reset form on open ─── */
  useEffect(() => {
    if (!open) return;
    if (parcela) {
      setNombre(parcela.nombre || '');
      const cv = parcela.cultivo || '';
      if (CULTIVOS.includes(cv)) { setCultivo(cv); setCultivoOtro(''); }
      else if (cv) { setCultivo('Otro'); setCultivoOtro(cv); }
      else { setCultivo(undefined); setCultivoOtro(''); }
      setUbicacion(parcela.ubicacion || '');
      setGeojson(parcela.geojson || null);
      setAreaHa(parcela.area_hectareas || 0);
    } else {
      setNombre(''); setCultivo(undefined); setCultivoOtro('');
      setUbicacion(''); setGeojson(null); setAreaHa(0);
    }
    setSearchQuery(''); setSuggestions([]); setShowSuggestions(false);
  }, [open, parcela]);

  /* ─── Body scroll lock + ESC ─── */
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey); };
  }, [open, onClose]);

  /* ─── Process drawn polygon ─── */
  const handleDrawn = useCallback(async (layer: any) => {
    const geo = layer.toGeoJSON();
    const coords = geo.geometry.coordinates[0].map((c: number[]) => [c[0], c[1]]);
    const area = calcAreaHa(coords);
    setGeojson(geo);
    setAreaHa(area);
    const center = layer.getBounds().getCenter();
    const loc = await reverseGeo(center.lat, center.lng);
    if (loc) setUbicacion(loc);
  }, []);

  /* ─── Process GeoJSON ─── */
  const processGeoJSON = useCallback(async (json: any) => {
    try {
      let feature = json;
      if (json.type === 'FeatureCollection') feature = json.features?.[0];
      if (feature?.type === 'Feature') feature = feature.geometry;
      if (feature?.type === 'LineString' && feature.coordinates?.length >= 3) {
        const coords = [...feature.coordinates];
        if (coords[0][0] !== coords[coords.length - 1][0] || coords[0][1] !== coords[coords.length - 1][1]) coords.push(coords[0]);
        feature = { type: 'Polygon', coordinates: [coords] };
      }
      if (feature?.type !== 'Polygon' && feature?.type !== 'MultiPolygon') return;

      const coords = feature.type === 'Polygon' ? feature.coordinates[0] : feature.coordinates[0][0];
      const area = calcAreaHa(coords);
      const fullGeo = { type: 'Feature', geometry: feature, properties: {} };

      if (drawnItemsRef.current) {
        drawnItemsRef.current.clearLayers();
        const geoLayer = L.geoJSON(feature, { style: POLYGON_STYLE });
        geoLayer.eachLayer((l) => drawnItemsRef.current!.addLayer(l));
      }

      setGeojson(fullGeo);
      setAreaHa(area);

      setTimeout(async () => {
        if (mapInstanceRef.current && drawnItemsRef.current?.getLayers().length) {
          const bounds = drawnItemsRef.current.getBounds();
          if (bounds.isValid()) {
            mapInstanceRef.current.fitBounds(bounds, { padding: [40, 40], maxZoom: 16 });
            const c = bounds.getCenter();
            const loc = await reverseGeo(c.lat, c.lng);
            if (loc) setUbicacion(loc);
          }
        }
      }, 100);
    } catch { /* ignore */ }
  }, []);

  /* ─── MAP INITIALIZATION ─── */
  useEffect(() => {
    if (!open) return;

    const raf = requestAnimationFrame(() => {
      const timer = setTimeout(() => {
        const container = mapContainerRef.current;
        if (!container || container.offsetWidth === 0 || container.offsetHeight === 0) return;

        if (mapInstanceRef.current) { mapInstanceRef.current.remove(); mapInstanceRef.current = null; }
        if ((container as any)._leaflet_id) delete (container as any)._leaflet_id;

        const map = L.map(container, {
          center: MEXICO_CENTER, zoom: 5, zoomControl: false,
          scrollWheelZoom: false, doubleClickZoom: false, touchZoom: false, boxZoom: false,
          attributionControl: false,
        });

        L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
          maxZoom: 19,
        }).addTo(map);

        L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}', {
          maxZoom: 19,
        }).addTo(map);

        const drawnItems = new L.FeatureGroup();
        map.addLayer(drawnItems);
        drawnItemsRef.current = drawnItems;

        const drawControl = new L.Control.Draw({
          draw: {
            polygon: { allowIntersection: false, shapeOptions: POLYGON_STYLE },
            polyline: false, rectangle: false, circle: false, marker: false, circlemarker: false,
          },
          edit: { featureGroup: drawnItems },
        });
        map.addControl(drawControl);

        map.on(L.Draw.Event.CREATED, (e: any) => {
          drawnItems.clearLayers();
          drawnItems.addLayer(e.layer);
          handleDrawn(e.layer);
        });
        map.on(L.Draw.Event.EDITED, () => {
          const layers = drawnItems.getLayers();
          if (layers.length) handleDrawn(layers[0]);
        });
        map.on(L.Draw.Event.DELETED, () => { setGeojson(null); setAreaHa(0); });

        mapInstanceRef.current = map;
        map.invalidateSize();
        setTimeout(() => map.invalidateSize(), 200);

        if (parcela?.geojson) {
          setTimeout(() => processGeoJSON(parcela.geojson), 300);
        }
      }, 400);

      return () => clearTimeout(timer);
    });

    return () => {
      cancelAnimationFrame(raf);
      if (mapInstanceRef.current) { mapInstanceRef.current.remove(); mapInstanceRef.current = null; }
      const container = mapContainerRef.current;
      if (container && (container as any)._leaflet_id) delete (container as any)._leaflet_id;
    };
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  /* ─── Search ─── */
  const handleSearchChange = (q: string) => {
    setSearchQuery(q);
    if (searchTimer.current) clearTimeout(searchTimer.current);
    if (q.trim().length < 3) { setSuggestions([]); setShowSuggestions(false); return; }
    searchTimer.current = setTimeout(async () => {
      const results = await forwardGeo(q);
      setSuggestions(results);
      setShowSuggestions(results.length > 0);
    }, 500);
  };

  const selectSuggestion = (s: { label: string; lat: number; lng: number }) => {
    const short = s.label.split(',').slice(0, 2).join(',').trim();
    setSearchQuery(short);
    setShowSuggestions(false);
    setUbicacion(short);
    mapInstanceRef.current?.setView([s.lat, s.lng], 14, { animate: true });
  };

  /* ─── File upload with validation ─── */
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file metadata (extension, MIME, size)
    const fileErr = validateGeoJSONFile(file);
    if (fileErr) {
      toast({ title: 'Archivo inválido', description: fileErr, variant: 'destructive' });
      e.target.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = (evt) => {
      const raw = evt.target?.result as string;

      // Validate GeoJSON content (structure, injection, coordinate limits)
      const result = validateGeoJSONContent(raw);
      if (!result.valid) {
        toast({ title: 'GeoJSON inválido', description: result.error, variant: 'destructive' });
        return;
      }

      const json = result.data;
      if (json.type === 'FeatureCollection' && json.features?.length > 1 && onMultiFeatureDetected) {
        onClose();
        onMultiFeatureDetected(json);
        return;
      }
      processGeoJSON(json);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  /* ─── Submit ─── */
  const canSubmit = nombre.trim().length >= 2
    && ((cultivo && cultivo !== 'Otro') || (cultivo === 'Otro' && cultivoOtro.trim().length > 0))
    && geojson;

  const handleSubmit = async () => {
    if (!canSubmit) return;

    // Validate text fields for injection before submitting
    const cleanNombre = sanitizeTextInput(nombre);
    const nameErr = validateTextField(cleanNombre, 'Nombre del terreno', { minLength: 2, maxLength: 200, required: true });
    if (nameErr) { toast({ title: 'Error', description: nameErr, variant: 'destructive' }); return; }

    const finalCultivo = cultivo === 'Otro' ? sanitizeTextInput(cultivoOtro) : cultivo;
    const cultivoErr = validateTextField(finalCultivo || '', 'Cultivo', { minLength: 1, maxLength: 100, required: true });
    if (cultivoErr) { toast({ title: 'Error', description: cultivoErr, variant: 'destructive' }); return; }

    const cleanUbicacion = sanitizeTextInput(ubicacion);

    setIsSubmitting(true);
    const c = centroid(geojson);
    try {
      if (isEditing && parcela) {
        await updateParcela.mutateAsync({
          id: parcela.id, nombre: cleanNombre, cultivo: finalCultivo,
          ubicacion: cleanUbicacion || null, geojson, area_hectareas: areaHa,
          centro_lat: c?.lat ?? null, centro_lng: c?.lng ?? null,
        });
        toast({ title: 'Terreno actualizado', description: 'Los cambios se guardaron exitosamente.' });
      } else {
        await createParcela.mutateAsync({
          nombre: cleanNombre, cultivo: finalCultivo,
          ubicacion: cleanUbicacion || null, geojson, area_hectareas: areaHa,
          centro_lat: c?.lat ?? null, centro_lng: c?.lng ?? null,
        });
        toast({ title: 'Terreno agregado', description: 'Tu nuevo terreno se guardó exitosamente.' });
        toast({ title: '🌱 Análisis satelital iniciado', description: 'Se procesará tu nueva parcela. Recibirás una notificación cuando esté lista.' });
      }
      onClose();
    } catch (err: any) {
      toast({ title: 'Error', description: err?.message || 'No se pudo guardar.', variant: 'destructive' });
    } finally {
      setIsSubmitting(false);
    }
  };

  /* ─── RENDER ─── */
  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex bg-background">
      {/* ── Left sidebar panel ── */}
      <div className="relative z-10 flex flex-col w-full max-w-[380px] h-full bg-card shadow-xl border-r border-border overflow-y-auto">
        {/* Header */}
        <div className="flex items-center gap-3 px-5 pt-5 pb-2">
          <button
            onClick={onClose}
            className="flex items-center gap-1 text-[0.82rem] text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver
          </button>
        </div>

        <div className="flex-1 px-5 py-4 space-y-5">
          <div>
            <h2 className="font-serif text-xl text-foreground font-semibold">
              {isEditing ? 'Editar terreno' : 'Agregar nuevo terreno'}
            </h2>
            <p className="text-muted-foreground text-[0.8rem] mt-1">
              Busca tu ubicación y dibuja el polígono en el mapa
            </p>
          </div>

          {/* Search bar */}
          <div className="relative">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                value={searchQuery}
                onChange={e => handleSearchChange(e.target.value)}
                onFocus={() => suggestions.length > 0 && setShowSuggestions(true)}
                onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                placeholder="Buscar ubicación..."
                className="pl-9 pr-8 bg-muted/50 border-border rounded-lg"
              />
            </div>
            {showSuggestions && suggestions.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-popover border border-border rounded-lg shadow-lg z-50 max-h-48 overflow-y-auto">
                {suggestions.map((s, i) => (
                  <button
                    key={i}
                    onMouseDown={() => selectSuggestion(s)}
                    className="w-full text-left px-3 py-2.5 text-[0.82rem] hover:bg-accent transition-colors border-b border-border/50 last:border-0"
                  >
                    <MapPin className="inline h-3.5 w-3.5 mr-1.5 text-muted-foreground" />
                    {s.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Form fields */}
          <div className="space-y-4">
            <div className="space-y-1.5">
              <Label className="text-[0.82rem] font-medium">Nombre del terreno *</Label>
              <Input
                value={nombre}
                onChange={e => setNombre(e.target.value)}
                placeholder="Ej: Parcela Norte A"
                className="bg-muted/50 border-border rounded-lg"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-[0.82rem] font-medium">Cultivo *</Label>
              <Select value={cultivo} onValueChange={v => setCultivo(v)}>
                <SelectTrigger className="bg-muted/50 border-border rounded-lg">
                  <SelectValue placeholder="Selecciona cultivo" />
                </SelectTrigger>
                <SelectContent className="z-[10050]">
                  {CULTIVOS.map(c => (
                    <SelectItem key={c} value={c}>{c}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {cultivo === 'Otro' && (
              <div className="space-y-1.5">
                <Label className="text-[0.82rem] font-medium">¿Cuál cultivo?</Label>
                <Input
                  value={cultivoOtro}
                  onChange={e => setCultivoOtro(e.target.value)}
                  placeholder="Nombre del cultivo"
                  className="bg-muted/50 border-border rounded-lg"
                />
              </div>
            )}

            <div className="space-y-1.5">
              <Label className="text-[0.82rem] font-medium">Ubicación</Label>
              <Input
                value={ubicacion}
                onChange={e => setUbicacion(e.target.value)}
                placeholder="Se llena automáticamente"
                className="bg-muted/50 border-border rounded-lg"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-[0.82rem] font-medium">Hectáreas</Label>
              <div className="flex items-center gap-2 h-10 px-3 bg-muted/50 border border-border rounded-lg text-sm">
                {areaHa > 0 ? (
                  <span className="font-medium text-foreground font-mono">{areaHa} ha</span>
                ) : (
                  <span className="text-muted-foreground">Dibuja el polígono en el mapa</span>
                )}
              </div>
            </div>

            <label className="inline-flex items-center gap-1.5 cursor-pointer text-[0.82rem] text-primary hover:text-primary/80 transition-colors">
              <Upload className="h-3.5 w-3.5" />
              O sube un archivo GeoJSON
              <input
                type="file"
                accept=".geojson,.json"
                className="hidden"
                onChange={handleFileUpload}
              />
            </label>
          </div>

          <Button
            onClick={handleSubmit}
            disabled={!canSubmit || isSubmitting}
            className="w-full"
            size="lg"
          >
            {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            <Leaf className="mr-2 h-4 w-4" />
            {isEditing ? 'Guardar cambios' : 'Guardar terreno'}
          </Button>
        </div>
      </div>

      {/* ── Map (fills remaining space) ── */}
      <div className="flex-1 relative">
        <div
          ref={mapContainerRef}
          className="absolute inset-0"
          style={{ zIndex: 0 }}
        />
      </div>
    </div>,
    document.body
  );
}
