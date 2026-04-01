import { useEffect, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Droplets, Wind, AlertTriangle, Loader2, Cloud, MapPin, Leaf } from 'lucide-react';
import { WeatherIcon, type WeatherIconKey } from '@/components/ui/weather-icons';
import { fetchForecast, analyzeWeatherRisks, getWeatherIcon } from '@/lib/weatherAPI';
import { toast } from 'sonner';
import { notifyWeatherAlert } from '@/lib/notifications';
import { getWeatherSatRecommendation } from '@/hooks/useAlertasSatelitales';

interface WeatherData {
  temp: number;
  tempMin: number;
  tempMax: number;
  precipitation: number;
  humidity: number;
  windSpeed: number;
  icon: string;
}

interface WeatherRisk {
  type: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  date: string;
  message: string;
  icon: string;
}

interface WeatherCardProps {
  embedded?: boolean;
  lat?: number | null;
  lng?: number | null;
  ubicacion?: string | null;
  ndvi?: number | null;
  ndmi?: number | null;
  canAccessNDMI?: boolean;
}

export function WeatherCard({ embedded = false, lat, lng, ubicacion, ndvi = null, ndmi = null, canAccessNDMI = false }: WeatherCardProps) {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [risks, setRisks] = useState<WeatherRisk[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const useLat = lat ?? 25.6866;
    const useLon = lng ?? -100.3161;

    async function loadWeather() {
      try {
        const data = await fetchForecast(useLat, useLon, 7);
        const today = {
          temp: data.daily.temperature_2m_mean[0],
          tempMin: data.daily.temperature_2m_min[0],
          tempMax: data.daily.temperature_2m_max[0],
          precipitation: data.daily.precipitation_probability_mean[0],
          humidity: data.daily.relative_humidity_2m_max[0],
          windSpeed: data.daily.wind_speed_10m_max[0],
          icon: getWeatherIcon(
            data.daily.precipitation_probability_mean[0],
            data.daily.temperature_2m_mean[0]
          )
        };
        setWeather(today);
        const detectedRisks = analyzeWeatherRisks(data);
        setRisks(detectedRisks);
        const criticalRisks = detectedRisks.filter(r => r.severity === 'critical');
        const highRisks = detectedRisks.filter(r => r.severity === 'high');
        if (criticalRisks.length > 0) {
          toast.warning('Alerta climática crítica detectada', { description: criticalRisks[0].message });
          await notifyWeatherAlert(criticalRisks[0].message, 'critical');
        } else if (highRisks.length > 0) {
          await notifyWeatherAlert(highRisks[0].message, 'high');
        }
      } catch (error) {
        console.error('Error al cargar clima:', error);
        toast.error('No se pudo cargar el pronóstico del clima');
      } finally {
        setLoading(false);
      }
    }
    loadWeather();
  }, [lat, lng]);

  if (loading) {
    const loader = (
      <div className="flex items-center justify-center h-28">
        <Loader2 className="h-5 w-5 animate-spin text-primary" />
      </div>
    );
    if (embedded) return loader;
    return <Card className="border-0 bg-card"><CardContent className="p-5">{loader}</CardContent></Card>;
  }

  if (!weather) return null;

  const satRec = getWeatherSatRecommendation(weather.precipitation, weather.temp, ndmi, ndvi, canAccessNDMI);

  const content = (
    <>
      <div className="flex items-center justify-between mb-3">
        <p className="text-xs font-medium text-[#9C9585]">Pronóstico de hoy</p>
        {ubicacion && (
          <div className="flex items-center gap-1">
            <MapPin className="h-3 w-3 text-[#9C9585]" strokeWidth={2} />
            <span className="text-[10px] font-medium text-[#9C9585]">{ubicacion}</span>
          </div>
        )}
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="flex items-start">
            <span className="text-4xl font-serif font-bold text-foreground leading-none tracking-tight">
              {weather.temp.toFixed(0)}
            </span>
            <span className="text-sm font-medium text-muted-foreground mt-0.5">°C</span>
          </div>
          <WeatherIcon icon={weather.icon as WeatherIconKey} size={32} />
        </div>
        <div className="h-10 w-px bg-border/40" />
        <div className="flex flex-col gap-1 flex-1">
          <div className="flex items-center gap-1.5">
            <Droplets className="h-3 w-3 text-info" strokeWidth={2} />
            <span className="text-xs text-foreground font-medium">{weather.precipitation.toFixed(0)}%</span>
            <span className="text-[10px] text-[#9C9585]">lluvia</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Cloud className="h-3 w-3 text-primary" strokeWidth={2} />
            <span className="text-xs text-foreground font-medium">{weather.humidity.toFixed(0)}%</span>
            <span className="text-[10px] text-[#9C9585]">humedad</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Wind className="h-3 w-3 text-muted-foreground" strokeWidth={2} />
            <span className="text-xs text-foreground font-medium">{weather.windSpeed.toFixed(0)}</span>
            <span className="text-[10px] text-[#9C9585]">km/h</span>
          </div>
        </div>
      </div>
      <p className="text-[10px] font-medium text-[#9C9585] mt-2">
        Min {weather.tempMin.toFixed(0)}° · Max {weather.tempMax.toFixed(0)}°
      </p>
      {/* Satellite-contextual weather recommendation */}
      {satRec && (
        <div className="mt-3 pt-3 border-t border-border/30">
          <div className="flex items-start gap-2">
            <Leaf className="h-3.5 w-3.5 text-primary flex-shrink-0 mt-0.5" strokeWidth={2} />
            <p className="text-xs text-foreground leading-relaxed">{satRec}</p>
          </div>
        </div>
      )}
      {risks.length > 0 && (
        <div className={`${satRec ? 'mt-2' : 'mt-3 pt-3 border-t border-border/30'}`}>
          {risks.slice(0, 1).map((risk, index) => (
            <Badge
              key={index}
              variant={risk.severity === 'critical' ? 'destructive' : 'secondary'}
              className="w-full justify-start text-[11px] py-1.5 font-medium"
            >
              <AlertTriangle className="h-3 w-3 mr-1.5 flex-shrink-0" strokeWidth={2} />
              {risk.message}
            </Badge>
          ))}
        </div>
      )}
    </>
  );

  if (embedded) return content;

  return (
    <Card className="border-0 bg-card">
      <CardContent className="p-5">{content}</CardContent>
    </Card>
  );
}
