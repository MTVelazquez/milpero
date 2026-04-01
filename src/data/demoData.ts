// Demo data for when demo mode is enabled

export const demoParcelas = [
  {
    id: "demo-1",
    usuario_id: "demo-user",
    nombre: "Parcela Norte A",
    cultivo: "Maíz",
    area_hectareas: 12.5,
    ubicacion: "Sector Norte",
    estado: "activo",
    geojson: {
      type: "Feature",
      properties: {},
      geometry: {
        type: "Polygon",
        coordinates: [[
          [-99.1332, 19.4326],
          [-99.1300, 19.4326],
          [-99.1300, 19.4350],
          [-99.1332, 19.4350],
          [-99.1332, 19.4326]
        ]]
      }
    },
    centro_lat: 19.4338,
    centro_lng: -99.1316,
    created_at: "2024-01-15T10:00:00Z",
    updated_at: "2024-01-15T10:00:00Z",
  },
  {
    id: "demo-2",
    usuario_id: "demo-user",
    nombre: "Parcela Sur B",
    cultivo: "Trigo",
    area_hectareas: 8.3,
    ubicacion: "Sector Sur",
    estado: "activo",
    geojson: {
      type: "Feature",
      properties: {},
      geometry: {
        type: "Polygon",
        coordinates: [[
          [-99.1400, 19.4300],
          [-99.1370, 19.4300],
          [-99.1370, 19.4320],
          [-99.1400, 19.4320],
          [-99.1400, 19.4300]
        ]]
      }
    },
    centro_lat: 19.4310,
    centro_lng: -99.1385,
    created_at: "2024-01-15T10:00:00Z",
    updated_at: "2024-01-15T10:00:00Z",
  }
];

export const demoSensores = [
  {
    id: "demo-sensor-1",
    parcela_id: "demo-1",
    nombre: "Nodo A1",
    tipo: "nodo",
    zona: "Norte",
    estado: "operando",
    bateria: 85,
    ultimo_dato: {
      temperatura: 22.5,
      humedad: 65,
      ph: 6.8,
      ec: 1.2,
      luz: 45000
    },
    created_at: "2024-01-15T10:00:00Z",
  },
  {
    id: "demo-sensor-2",
    parcela_id: "demo-2",
    nombre: "Nodo B1",
    tipo: "nodo",
    zona: "Sur",
    estado: "operando",
    bateria: 72,
    ultimo_dato: {
      temperatura: 24.1,
      humedad: 58,
      ph: 7.2,
      ec: 1.1,
      luz: 48000
    },
    created_at: "2024-01-15T10:00:00Z",
  }
];

export const demoAlertas = [
  {
    id: "demo-alerta-1",
    parcela_id: "demo-1",
    sensor_id: "demo-sensor-1",
    titulo: "Humedad baja detectada",
    tipo: "humedad",
    severidad: "media",
    descripcion: "La humedad del suelo está por debajo del 60% en la zona norte",
    reconocida: false,
    created_at: "2024-01-15T14:30:00Z",
  },
  {
    id: "demo-alerta-2",
    parcela_id: "demo-2",
    sensor_id: "demo-sensor-2",
    titulo: "Temperatura elevada",
    tipo: "temperatura",
    severidad: "alta",
    descripcion: "La temperatura supera los 25°C en la zona sur",
    reconocida: false,
    created_at: "2024-01-15T15:15:00Z",
  }
];

export const demoTareas = [
  {
    id: "demo-tarea-1",
    parcela_id: "demo-1",
    titulo: "Riego programado",
    descripcion: "Activar sistema de riego en zona norte por 2 horas",
    estado: "pendiente",
    prioridad: "alta",
    asignado_a: "Operador Campo",
    costo_estimado: 150,
    duracion_estimada: "2 horas",
    materiales: ["Agua", "Energía eléctrica"],
    created_at: "2024-01-15T08:00:00Z",
    completado_at: null,
  },
  {
    id: "demo-tarea-2", 
    parcela_id: "demo-2",
    titulo: "Aplicación de fertilizante",
    descripcion: "Aplicar fertilizante NPK en zona sur según cronograma",
    estado: "en_progreso",
    prioridad: "media",
    asignado_a: "Técnico Agrícola",
    costo_estimado: 280,
    duracion_estimada: "4 horas",
    materiales: ["Fertilizante NPK", "Equipo aplicador"],
    created_at: "2024-01-14T10:00:00Z",
    completado_at: null,
  },
  {
    id: "demo-tarea-3",
    parcela_id: "demo-1",
    titulo: "Mantenimiento sensores",
    descripcion: "Revisión mensual y limpieza de sensores en zona norte",
    estado: "completado",
    prioridad: "baja",
    asignado_a: "Técnico Sistemas",
    costo_estimado: 120,
    duracion_estimada: "1.5 horas",
    materiales: ["Kit limpieza", "Herramientas"],
    created_at: "2024-01-13T09:00:00Z",
    completado_at: "2024-01-13T10:30:00Z",
  }
];

export const demoLecturas = [
  {
    id: "demo-lectura-1",
    sensor_id: "demo-sensor-1",
    timestamp: "2024-01-15T16:00:00Z",
    temperatura: 22.5,
    humedad: 65,
    ph: 6.8,
    ec: 1.2,
    luz: 45000
  },
  {
    id: "demo-lectura-2",
    sensor_id: "demo-sensor-2", 
    timestamp: "2024-01-15T16:00:00Z",
    temperatura: 24.1,
    humedad: 58,
    ph: 7.2,
    ec: 1.1,
    luz: 48000
  }
];