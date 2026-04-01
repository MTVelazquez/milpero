export interface AutomationRule {
  id: string;
  name: string;
  description: string;
  trigger: {
    metric?: string;
    condition?: string;
    threshold?: number;
    duration?: string;
    // Para condiciones compuestas
    conditions?: Array<{
      metric: string;
      condition: string;
      threshold: number;
    }>;
  };
  action: {
    type: 'alert' | 'email' | 'task' | 'webhook';
    target: string;
    message?: string;
  };
  enabled: boolean;
  priority: 'low' | 'medium' | 'high';
  createdAt: string;
  lastTriggered?: string;
}

export const automations: AutomationRule[] = [
  {
    id: 'auto-1',
    name: 'Alerta de Humedad Baja',
    description: 'Notificar cuando la humedad del suelo cae por debajo del umbral crítico',
    trigger: {
      metric: 'moisture',
      condition: '<',
      threshold: 25,
      duration: '6 horas',
    },
    action: {
      type: 'alert',
      target: 'WhatsApp (demo)',
      message: 'Humedad crítica detectada en {plot_name}',
    },
    enabled: true,
    priority: 'high',
    createdAt: '2025-10-15T10:00:00Z',
    lastTriggered: '2025-11-03T02:15:00Z',
  },
  {
    id: 'auto-2',
    name: 'Caída en NDVI',
    description: 'Crear tarea de inspección cuando NDVI cae significativamente',
    trigger: {
      metric: 'ndvi',
      condition: 'cae',
      threshold: 15,
      duration: '7 días',
    },
    action: {
      type: 'task',
      target: 'Agrónomo',
      message: 'Inspeccionar {plot_name} - posible estrés del cultivo',
    },
    enabled: true,
    priority: 'medium',
    createdAt: '2025-10-20T09:00:00Z',
    lastTriggered: '2025-11-02T14:20:00Z',
  },
  {
    id: 'auto-3',
    name: 'Batería Baja en Sensores',
    description: 'Alerta cuando la batería de un sensor cae por debajo del 20%',
    trigger: {
      metric: 'battery',
      condition: '<',
      threshold: 20,
    },
    action: {
      type: 'email',
      target: 'mantenimiento@smartgrow.demo',
      message: 'Reemplazo de batería requerido en {sensor_name}',
    },
    enabled: true,
    priority: 'high',
    createdAt: '2025-10-10T08:00:00Z',
    lastTriggered: '2025-11-03T06:30:00Z',
  },
  {
    id: 'auto-4',
    name: 'pH Fuera de Rango',
    description: 'Notificar cuando el pH está fuera del rango óptimo para el cultivo',
    trigger: {
      metric: 'ph',
      condition: 'fuera de 6.0-7.5',
      threshold: 0,
    },
    action: {
      type: 'alert',
      target: 'App móvil',
      message: 'Ajuste de pH requerido en {plot_name}',
    },
    enabled: false,
    priority: 'medium',
    createdAt: '2025-10-18T11:00:00Z',
  },
  {
    id: 'auto-5',
    name: 'Riesgo de Sobreriego',
    description: 'Alertar cuando la humedad excede el umbral máximo',
    trigger: {
      metric: 'moisture',
      condition: '>',
      threshold: 65,
      duration: '3 horas',
    },
    action: {
      type: 'task',
      target: 'Operador de Riego',
      message: 'Reducir frecuencia de riego en {plot_name}',
    },
    enabled: true,
    priority: 'low',
    createdAt: '2025-10-25T07:00:00Z',
    lastTriggered: '2025-11-03T08:45:00Z',
  },
  {
    id: 'auto-6',
    name: 'Alto Riesgo de Hongo (Antracnosis)',
    description: 'Detectar condiciones óptimas para desarrollo de hongos: alta humedad y temperatura',
    trigger: {
      conditions: [
        {
          metric: 'moisture',
          condition: '>',
          threshold: 80,
        },
        {
          metric: 'temperature',
          condition: '>',
          threshold: 25,
        },
      ],
      duration: '3 días',
    },
    action: {
      type: 'alert',
      target: 'Agrónomo + WhatsApp',
      message: 'ALERTA: Condiciones favorables para Antracnosis en {plot_name} - Considerar fungicida preventivo',
    },
    enabled: true,
    priority: 'high',
    createdAt: '2025-11-03T10:00:00Z',
    lastTriggered: '2025-11-07T14:30:00Z',
  },
];
