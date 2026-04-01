import { useState, useEffect, useRef, useCallback } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet-draw';
import 'leaflet-draw/dist/leaflet.draw.css';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, Leaf, MapPin, Upload, Loader2, Plus, ChevronRight, ArrowLeft } from 'lucide-react';
import { useNominatim, type GeoSuggestion } from '@/hooks/useNominatim';
import logoMain from '@/assets/smartgrow-logo-main.png';
import MiniPolygonMap from '@/components/onboarding/MiniPolygonMap';

const CULTIVOS = ['Aguacate', 'Arándano', 'Maíz', 'Fresa', 'Jitomate', 'Trigo', 'Sorgo', 'Chile', 'Otro'];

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
  return area / 10000;
}

function getCentroid(coords: number[][]): [number, number] {
  let latSum = 0, lngSum = 0;
  coords.forEach(c => { lngSum += c[0]; latSum += c[1]; });
  return [latSum / coords.length, lngSum / coords.length];
}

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

interface OnboardingStep2Props {
  onAddParcela: (parcela: {
    nombre: string;
    cultivo: string;
    areaHa: number;
    ubicacion: string;
    geojson: any;
    center: [number, number];
  }) => Promise<void>;
  adding: boolean;
  addedParcelas: AddedParcela[];
  onNext: () => void;
  onBack: () => void;
}

export default function OnboardingStep2({ onAddParcela, adding, addedParcelas, onNext, onBack }: OnboardingStep2Props) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<L.Map | null>(null);
  const drawnItems = useRef<L.FeatureGroup>(new L.FeatureGroup());

  const [form, setForm] = useState<ParcelaForm>({
    nombre: '', cultivo: '', cultivoOtro: '', ubicacion: '',
    geojson: null, areaHa: 0, center: [0, 0],
  });

  const [showForm, setShowForm] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const { suggestions, isSearching, forwardGeocode, clearSuggestions, reverseGeocode } = useNominatim();

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setShowSuggestions(true);
    forwardGeocode(value);
  };

  const handleSuggestionClick = (s: GeoSuggestion) => {
    setSearchQuery(s.label);
    setShowSuggestions(false);
    clearSuggestions();
    const parts = s.label.split(', ');
    const shortLocation = parts.slice(0, 2).join(', ');
    setForm(p => ({ ...p, ubicacion: shortLocation }));
    if (mapInstance.current) {
      mapInstance.current.setView([s.lat, s.lng], 14, { animate: true });
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const json = JSON.parse(evt.target?.result as string);
        processGeoJSON(json);
      } catch {
        // invalid JSON
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const processGeoJSON = useCallback((geojson: any) => {
    try {
      let feature = geojson;
      if (geojson.type === 'FeatureCollection') feature = geojson.features?.[0];
      if (feature?.type === 'Feature') feature = feature.geometry;
      if (feature?.type === 'LineString' && feature.coordinates?.length >= 3) {
        const coords = [...feature.coordinates];
        if (coords[0][0] !== coords[coords.length - 1][0] || coords[0][1] !== coords[coords.length - 1][1]) {
          coords.push(coords[0]);
        }
        feature = { type: 'Polygon', coordinates: [coords] };
      }
      if (feature?.type !== 'Polygon' && feature?.type !== 'MultiPolygon') return;

      const coords = feature.type === 'Polygon' ? feature.coordinates[0] : feature.coordinates[0][0];
      const area = calculateAreaHectares(coords);
      const center = getCentroid(coords);

      drawnItems.current.clearLayers();
      const geoLayer = L.geoJSON(feature, {
        style: { color: '#C4724E', weight: 3, fillColor: '#C4724E', fillOpacity: 0.25 },
      });
      geoLayer.eachLayer((l) => drawnItems.current.addLayer(l));

      if (mapInstance.current) {
        mapInstance.current.fitBounds(drawnItems.current.getBounds(), { padding: [30, 30] });
      }

      const fullGeoJSON = { type: 'Feature', geometry: feature, properties: {} };
      setForm(p => ({ ...p, geojson: fullGeoJSON, areaHa: Math.round(area * 100) / 100, center }));

      reverseGeocode(center[0], center[1]).then(loc => {
        if (loc) setForm(p => ({ ...p, ubicacion: loc }));
      });
    } catch {
      // error processing
    }
  }, [reverseGeocode]);

  // Initialize map
  useEffect(() => {
    if (!mapRef.current || mapInstance.current) return;

    const map = L.map(mapRef.current, {
      center: [23.6, -102.5],
      zoom: 5,
      zoomControl: false,
      scrollWheelZoom: false,
      doubleClickZoom: false,
      touchZoom: false,
      boxZoom: false,
      attributionControl: false,
    });

    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 19,
    }).addTo(map);

    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 19,
    }).addTo(map);

    map.addLayer(drawnItems.current);

    const drawControl = new L.Control.Draw({
      draw: {
        polygon: {
          allowIntersection: false,
          shapeOptions: { color: '#C4724E', weight: 3, fillColor: '#C4724E', fillOpacity: 0.25 },
        },
        polyline: false,
        rectangle: false,
        circle: false,
        marker: false,
        circlemarker: false,
      },
      edit: { featureGroup: drawnItems.current },
    });
    map.addControl(drawControl);

    map.on(L.Draw.Event.CREATED, (e: any) => {
      drawnItems.current.clearLayers();
      drawnItems.current.addLayer(e.layer);

      const geo = e.layer.toGeoJSON();
      const coords = geo.geometry.coordinates[0].map((c: number[]) => [c[0], c[1]]);
      const area = calculateAreaHectares(coords);
      const center = getCentroid(coords);
      const fullGeo = { type: 'Feature', geometry: geo.geometry, properties: {} };
      setForm(p => ({ ...p, geojson: fullGeo, areaHa: Math.round(area * 100) / 100, center }));

      reverseGeocode(center[0], center[1]).then(loc => {
        if (loc) setForm(p => ({ ...p, ubicacion: loc }));
      });
    });

    map.on(L.Draw.Event.EDITED, () => {
      const layers = drawnItems.current.getLayers();
      if (layers.length > 0) {
        const geo = (layers[0] as any).toGeoJSON();
        const coords = geo.geometry.coordinates[0].map((c: number[]) => [c[0], c[1]]);
        const area = calculateAreaHectares(coords);
        const center = getCentroid(coords);
        setForm(p => ({ ...p, geojson: geo, areaHa: Math.round(area * 100) / 100, center }));
      }
    });

    map.on(L.Draw.Event.DELETED, () => {
      setForm(p => ({ ...p, geojson: null, areaHa: 0, center: [0, 0] }));
    });

    mapInstance.current = map;

    return () => {
      map.remove();
      mapInstance.current = null;
    };
  }, []);

  const handleSubmit = async () => {
    const cult = form.cultivo === 'Otro' ? form.cultivoOtro.trim() : form.cultivo;
    await onAddParcela({
      nombre: form.nombre.trim(),
      cultivo: cult,
      areaHa: form.areaHa,
      ubicacion: form.ubicacion,
      geojson: form.geojson,
      center: form.center,
    });
    // Reset form after successful add
    setForm({ nombre: '', cultivo: '', cultivoOtro: '', ubicacion: '', geojson: null, areaHa: 0, center: [0, 0] });
    drawnItems.current.clearLayers();
    setShowForm(false);
  };

  const handleAddAnother = () => {
    setShowForm(true);
  };

  const cult = form.cultivo === 'Otro' ? form.cultivoOtro.trim() : form.cultivo;
  const canSubmit = form.nombre.trim() && cult && form.geojson && !adding;
  const hasAddedParcelas = addedParcelas.length > 0;

  return (
    <div className="fixed inset-0 z-50 flex bg-background">
      {/* Left panel */}
      <div className="relative z-10 flex flex-col w-full max-w-[380px] h-full bg-card shadow-xl border-r border-border overflow-y-auto">
        {/* Logo + Back */}
        <div className="flex items-center gap-3 px-5 pt-5 pb-2">
          <button
            onClick={onBack}
            className="flex items-center gap-1 text-[0.82rem] text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver
          </button>
          <div className="flex-1" />
          <img src={logoMain} alt="SmartGrow" className="h-7" />
        </div>

        <div className="flex-1 px-5 py-4 space-y-5">
          <div>
            <h2 className="font-serif text-xl text-foreground font-semibold">
              {hasAddedParcelas && !showForm ? 'Terrenos agregados' : 'Agrega tu primer terreno'}
            </h2>
            <p className="text-muted-foreground text-[0.8rem] mt-1">
              {hasAddedParcelas && !showForm
                ? 'Puedes agregar más o continuar al siguiente paso'
                : 'Busca tu ubicación y dibuja el polígono en el mapa'}
            </p>
          </div>

          {/* Added parcelas list */}
          {hasAddedParcelas && (
            <div className="space-y-2">
              {addedParcelas.map((p, i) => (
                <div key={i} className="flex items-center gap-3 bg-muted/50 rounded-lg px-3 py-2.5 border border-border">
                  <Leaf className="h-4 w-4 text-primary shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[0.85rem] font-medium truncate">{p.nombre}</p>
                    <p className="text-[0.75rem] text-muted-foreground">{p.cultivo} · {p.areaHa} ha</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Show form or add-another / continue buttons */}
          {showForm ? (
            <>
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
                  {isSearching && (
                    <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground animate-spin" />
                  )}
                </div>
                {showSuggestions && suggestions.length > 0 && (
                  <div className="absolute top-full left-0 right-0 mt-1 bg-popover border border-border rounded-lg shadow-lg z-50 max-h-48 overflow-y-auto">
                    {suggestions.map((s, i) => (
                      <button
                        key={i}
                        onMouseDown={() => handleSuggestionClick(s)}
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
                    value={form.nombre}
                    onChange={e => setForm(p => ({ ...p, nombre: e.target.value }))}
                    placeholder="Ej: Parcela Norte A"
                    className="bg-muted/50 border-border rounded-lg"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label className="text-[0.82rem] font-medium">Cultivo *</Label>
                  <Select value={form.cultivo} onValueChange={v => setForm(p => ({ ...p, cultivo: v }))}>
                    <SelectTrigger className="bg-muted/50 border-border rounded-lg">
                      <SelectValue placeholder="Selecciona cultivo" />
                    </SelectTrigger>
                    <SelectContent>
                      {CULTIVOS.map(c => (
                        <SelectItem key={c} value={c}>{c}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {form.cultivo === 'Otro' && (
                  <div className="space-y-1.5">
                    <Label className="text-[0.82rem] font-medium">¿Cuál cultivo?</Label>
                    <Input
                      value={form.cultivoOtro}
                      onChange={e => setForm(p => ({ ...p, cultivoOtro: e.target.value }))}
                      placeholder="Nombre del cultivo"
                      className="bg-muted/50 border-border rounded-lg"
                    />
                  </div>
                )}

                <div className="space-y-1.5">
                  <Label className="text-[0.82rem] font-medium">Ubicación</Label>
                  <Input
                    value={form.ubicacion}
                    onChange={e => setForm(p => ({ ...p, ubicacion: e.target.value }))}
                    placeholder="Se llena automáticamente"
                    className="bg-muted/50 border-border rounded-lg"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label className="text-[0.82rem] font-medium">Hectáreas</Label>
                  <div className="flex items-center gap-2 h-10 px-3 bg-muted/50 border border-border rounded-lg text-sm">
                    {form.areaHa > 0 ? (
                      <span className="font-medium text-foreground">{form.areaHa} ha</span>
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
                disabled={!canSubmit}
                className="w-full"
                size="lg"
              >
                <Leaf className="mr-2 h-4 w-4" />
                {adding ? 'Agregando...' : 'Agregar terreno'}
              </Button>
            </>
          ) : (
            /* After adding — show options */
            <div className="space-y-3">
              <Button
                variant="outline"
                onClick={handleAddAnother}
                className="w-full"
                size="lg"
              >
                <Plus className="mr-2 h-4 w-4" />
                Agregar otro terreno
              </Button>

              <Button
                onClick={onNext}
                className="w-full"
                size="lg"
              >
                Continuar
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          )}
        </div>

        {/* Step indicator at bottom */}
        <div className="px-5 py-4 border-t border-border">
          <div className="flex items-center justify-between">
            <span className="text-[0.78rem] text-muted-foreground">Paso 2 de 3</span>
            <div className="flex gap-1.5">
              {[1, 2, 3].map(s => (
                <div
                  key={s}
                  className={`h-1.5 rounded-full transition-all ${
                    s === 2 ? 'w-6 bg-primary' : s < 2 ? 'w-1.5 bg-primary/60' : 'w-1.5 bg-primary/20'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Map */}
      <div className="flex-1 relative">
        <div ref={mapRef} className="absolute inset-0" style={{ zIndex: 0 }} />
      </div>
    </div>
  );
}
