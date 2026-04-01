export type TaskStatus = 'todo' | 'doing' | 'done';

export interface TaskDetails {
  quantity?: string;
  specification?: string;
  estimatedCost?: number;
  duration?: string;
  materials?: string[];
}

export interface AssignedUser {
  name: string;
  role: string;
  avatar?: string;
  initials: string;
}

export interface Task {
  id: string;
  title: string;
  status: TaskStatus;
  plotId?: string;
  sensorId?: string;
  dueDate?: string;
  notes?: string;
  assignedTo?: AssignedUser;
  priority: 'low' | 'medium' | 'high';
  createdAt: string;
  details?: TaskDetails;
}

export const availableUsers: AssignedUser[] = [
  { name: 'Juan Pérez', role: 'Técnico de Campo', initials: 'JP', avatar: '' },
  { name: 'María González', role: 'Agrónomo', initials: 'MG', avatar: '' },
  { name: 'Carlos Ramírez', role: 'Operador de Riego', initials: 'CR', avatar: '' },
  { name: 'Ana Martínez', role: 'Operador', initials: 'AM', avatar: '' },
  { name: 'Luis Torres', role: 'Técnico', initials: 'LT', avatar: '' },
];

export const tasks: Task[] = [
  {
    id: 'task-1',
    title: 'Calibrar sensor Nodo B1',
    status: 'todo',
    plotId: 'plot-2',
    dueDate: '2025-11-05',
    priority: 'high',
    assignedTo: availableUsers[0],
    notes: 'Verificar lecturas de pH que parecen inconsistentes',
    createdAt: '2025-11-03T08:00:00Z',
    details: {
      duration: '2 horas',
      materials: ['Kit de calibración pH', 'Soluciones buffer 4.0 y 7.0'],
      estimatedCost: 450,
    },
  },
  {
    id: 'task-2',
    title: 'Reemplazar batería sensor Alpha-1',
    status: 'doing',
    sensorId: 'sensor-5',
    plotId: 'plot-4',
    dueDate: '2025-11-04',
    priority: 'high',
    assignedTo: availableUsers[0],
    createdAt: '2025-11-02T10:00:00Z',
    details: {
      specification: 'Batería litio 3.6V 2400mAh',
      duration: '30 minutos',
      estimatedCost: 320,
    },
  },
  {
    id: 'task-3',
    title: 'Inspección visual Parcela Sur B',
    status: 'todo',
    plotId: 'plot-2',
    dueDate: '2025-11-06',
    priority: 'medium',
    assignedTo: availableUsers[1],
    notes: 'Verificar caída en NDVI detectada por teledetección',
    createdAt: '2025-11-02T15:00:00Z',
    details: {
      duration: '1.5 horas',
      materials: ['Cámara', 'GPS', 'Formato de inspección'],
      estimatedCost: 0,
    },
  },
  {
    id: 'task-4',
    title: 'Ajustar riego en Sector Alpha',
    status: 'todo',
    plotId: 'plot-4',
    dueDate: '2025-11-04',
    priority: 'medium',
    assignedTo: availableUsers[2],
    notes: 'Reducir frecuencia - humedad elevada detectada',
    createdAt: '2025-11-03T09:00:00Z',
    details: {
      specification: 'Reducir de 3 a 2 riegos semanales',
      duration: '15 minutos programación',
      estimatedCost: 0,
    },
  },
  {
    id: 'task-5',
    title: 'Aplicar fertilizante NPK Parcela Este C',
    status: 'done',
    plotId: 'plot-3',
    priority: 'low',
    assignedTo: availableUsers[3],
    createdAt: '2025-10-28T07:00:00Z',
    details: {
      quantity: '20 kg/ha',
      specification: 'NPK 15-15-15',
      estimatedCost: 850,
      duration: '3 horas',
    },
  },
  {
    id: 'task-6',
    title: 'Revisión mensual de sistema de riego',
    status: 'todo',
    dueDate: '2025-11-10',
    priority: 'low',
    assignedTo: availableUsers[4],
    createdAt: '2025-11-01T08:00:00Z',
    details: {
      duration: '4 horas',
      materials: ['Herramientas básicas', 'Repuestos filtros'],
      estimatedCost: 1200,
    },
  },
];
