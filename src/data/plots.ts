export type IrrigationStatus = 'Óptimo' | 'Deficiente' | 'Exceso';
export type CropType = 'Aguacate' | 'Arándano' | 'Maíz' | 'Fresa' | 'Jitomate';

export interface Plot {
  id: string;
  farmId: string;
  name: string;
  crop: CropType;
  areaHa: number;
  irrigationStatus: IrrigationStatus;
  lastReadingAt: string;
  healthScore: number; // 0-100
  location: { lat: number; lng: number };
}

export const plots: Plot[] = [
  {
    id: 'plot-1',
    farmId: 'farm-1',
    name: 'Parcela Norte A',
    crop: 'Aguacate',
    areaHa: 5.2,
    irrigationStatus: 'Óptimo',
    lastReadingAt: '2025-11-03T08:30:00Z',
    healthScore: 87,
    location: { lat: 19.4, lng: -101.2 },
  },
  {
    id: 'plot-2',
    farmId: 'farm-1',
    name: 'Parcela Sur B',
    crop: 'Arándano',
    areaHa: 3.8,
    irrigationStatus: 'Deficiente',
    lastReadingAt: '2025-11-03T07:15:00Z',
    healthScore: 62,
    location: { lat: 19.39, lng: -101.21 },
  },
  {
    id: 'plot-3',
    farmId: 'farm-1',
    name: 'Parcela Este C',
    crop: 'Maíz',
    areaHa: 8.5,
    irrigationStatus: 'Óptimo',
    lastReadingAt: '2025-11-03T09:00:00Z',
    healthScore: 91,
    location: { lat: 19.41, lng: -101.19 },
  },
  {
    id: 'plot-4',
    farmId: 'farm-2',
    name: 'Sector Alpha',
    crop: 'Fresa',
    areaHa: 4.2,
    irrigationStatus: 'Exceso',
    lastReadingAt: '2025-11-03T08:45:00Z',
    healthScore: 74,
    location: { lat: 20.67, lng: -103.35 },
  },
  {
    id: 'plot-5',
    farmId: 'farm-2',
    name: 'Sector Beta',
    crop: 'Jitomate',
    areaHa: 6.1,
    irrigationStatus: 'Óptimo',
    lastReadingAt: '2025-11-03T08:20:00Z',
    healthScore: 85,
    location: { lat: 20.68, lng: -103.34 },
  },
];
