export type AlertSeverity = 'low' | 'medium' | 'high';
export type AlertType = 'humidity_low' | 'humidity_high' | 'ndvi_drop' | 'ph_anomaly' | 'battery_low' | 'sensor_offline' | 'fungus_risk';

export interface Alert {
  id: string;
  type: AlertType;
  severity: AlertSeverity;
  message: string;
  createdAt: string;
  plotId?: string;
  sensorId?: string;
  acknowledged: boolean;
}

export const alerts: Alert[] = [
  {
    id: 'alert-1',
    type: 'humidity_low',
    severity: 'medium',
    message: 'Humedad del suelo por debajo del 30% en Parcela Sur B durante 6 horas',
    createdAt: '2025-11-03T02:15:00Z',
    plotId: 'plot-2',
    acknowledged: false,
  },
  {
    id: 'alert-2',
    type: 'battery_low',
    severity: 'high',
    message: 'Batería crítica (15%) en sensor Alpha-1',
    createdAt: '2025-11-03T06:30:00Z',
    sensorId: 'sensor-5',
    plotId: 'plot-4',
    acknowledged: false,
  },
  {
    id: 'alert-3',
    type: 'ndvi_drop',
    severity: 'medium',
    message: 'Caída del 12% en NDVI detectada en Parcela Sur B',
    createdAt: '2025-11-02T14:20:00Z',
    plotId: 'plot-2',
    acknowledged: true,
  },
  {
    id: 'alert-4',
    type: 'humidity_high',
    severity: 'low',
    message: 'Humedad elevada (68%) en Sector Alpha - posible sobreriego',
    createdAt: '2025-11-03T08:45:00Z',
    plotId: 'plot-4',
    acknowledged: false,
  },
  {
    id: 'alert-5',
    type: 'ph_anomaly',
    severity: 'low',
    message: 'pH fuera del rango óptimo (5.9) en Parcela Sur B',
    createdAt: '2025-11-03T07:15:00Z',
    plotId: 'plot-2',
    acknowledged: false,
  },
  {
    id: 'alert-6',
    type: 'fungus_risk',
    severity: 'high',
    message: 'ALTO RIESGO de Antracnosis: Humedad >80% y Temperatura >25°C durante 3 días en Parcela Sur B',
    createdAt: '2025-11-07T14:30:00Z',
    plotId: 'plot-2',
    acknowledged: false,
  },
];
