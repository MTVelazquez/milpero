export interface NDVIDataPoint {
  date: string;
  value: number;
}

export interface RemoteSensingData {
  plotId: string;
  ndviSeries: NDVIDataPoint[];
  ndmiSeries: NDVIDataPoint[];
  eviSeries: NDVIDataPoint[];
  lastSceneDate: string;
}

const generateTimeSeries = (baseValue: number, variance: number, days: number = 30): NDVIDataPoint[] => {
  const data: NDVIDataPoint[] = [];
  const today = new Date();
  
  for (let i = days; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const randomVariance = (Math.random() - 0.5) * variance;
    data.push({
      date: date.toISOString().split('T')[0],
      value: Math.max(0, Math.min(1, baseValue + randomVariance)),
    });
  }
  
  return data;
};

export const remoteSensingData: RemoteSensingData[] = [
  {
    plotId: 'plot-1',
    ndviSeries: generateTimeSeries(0.75, 0.1),
    ndmiSeries: generateTimeSeries(0.45, 0.08),
    eviSeries: generateTimeSeries(0.68, 0.09),
    lastSceneDate: '2025-11-02',
  },
  {
    plotId: 'plot-2',
    ndviSeries: generateTimeSeries(0.58, 0.12),
    ndmiSeries: generateTimeSeries(0.32, 0.1),
    eviSeries: generateTimeSeries(0.51, 0.11),
    lastSceneDate: '2025-11-02',
  },
  {
    plotId: 'plot-3',
    ndviSeries: generateTimeSeries(0.82, 0.08),
    ndmiSeries: generateTimeSeries(0.52, 0.07),
    eviSeries: generateTimeSeries(0.76, 0.08),
    lastSceneDate: '2025-11-02',
  },
  {
    plotId: 'plot-4',
    ndviSeries: generateTimeSeries(0.65, 0.13),
    ndmiSeries: generateTimeSeries(0.58, 0.11),
    eviSeries: generateTimeSeries(0.62, 0.12),
    lastSceneDate: '2025-11-02',
  },
  {
    plotId: 'plot-5',
    ndviSeries: generateTimeSeries(0.72, 0.09),
    ndmiSeries: generateTimeSeries(0.48, 0.08),
    eviSeries: generateTimeSeries(0.69, 0.09),
    lastSceneDate: '2025-11-02',
  },
];
