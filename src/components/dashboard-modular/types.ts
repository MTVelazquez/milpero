import {
  Satellite,
  BarChart3,
  LineChart,
  Thermometer,
  Tractor,
  Milk,
  AlertTriangle,
  CheckSquare,
  CloudSun,
  FileText,
  Layers,
  Sprout,
  Target,
  BookOpen,
  TrendingUp,
} from "lucide-react";

export type BlockSize = "1x1" | "2x1" | "1x2" | "2x2";
export type BlockWidth = "full" | "two_thirds" | "half" | "third";

export interface BlockTypeDef {
  label: string;
  icon: typeof Satellite;
  defaultSize: BlockSize;
  defaultWidth: BlockWidth;
  variant: "card" | "seamless";
  requiredIntegration: string | null;
  description: string;
  allowMultiple?: boolean;
}

export const BLOCK_TYPES: Record<string, BlockTypeDef> = {
  mapa_satelital: {
    label: "Mapa Satelital",
    icon: Satellite,
    defaultSize: "2x2",
    defaultWidth: "two_thirds",
    variant: "card",
    requiredIntegration: null,
    description: "Vista satelital con overlay NDVI de tu parcela",
  },
  indices_resumen: {
    label: "Indices de Vegetacion",
    icon: BarChart3,
    defaultSize: "1x1",
    defaultWidth: "third",
    variant: "card",
    requiredIntegration: null,
    description: "NDVI, NDMI, EVI y SAVI promedio actuales",
  },
  grafica_temporal: {
    label: "Evolucion Temporal",
    icon: LineChart,
    defaultSize: "1x1",
    defaultWidth: "two_thirds",
    variant: "card",
    requiredIntegration: null,
    description: "Grafica de indices vegetativos a lo largo del tiempo",
  },
  clima_invernadero: {
    label: "Clima Invernadero",
    icon: Thermometer,
    defaultSize: "1x1",
    defaultWidth: "third",
    variant: "card",
    requiredIntegration: "invernadero",
    description: "Temperatura, humedad, CO2 y luz del invernadero",
  },
  gps_tractores: {
    label: "GPS Tractores",
    icon: Tractor,
    defaultSize: "1x1",
    defaultWidth: "third",
    variant: "card",
    requiredIntegration: "campo",
    description: "Posicion en tiempo real y ruta del dia de maquinaria",
  },
  produccion_leche: {
    label: "Produccion Leche",
    icon: Milk,
    defaultSize: "2x1",
    defaultWidth: "two_thirds",
    variant: "card",
    requiredIntegration: "establo",
    description: "Produccion diaria de leche y metricas del establo",
  },
  alertas: {
    label: "Alertas",
    icon: AlertTriangle,
    defaultSize: "1x1",
    defaultWidth: "third",
    variant: "card",
    requiredIntegration: null,
    description: "Ultimas alertas activas de tus parcelas",
  },
  tareas: {
    label: "Tareas",
    icon: CheckSquare,
    defaultSize: "1x1",
    defaultWidth: "third",
    variant: "card",
    requiredIntegration: null,
    description: "Tareas pendientes del dia",
  },
  weather: {
    label: "Clima",
    icon: CloudSun,
    defaultSize: "1x1",
    defaultWidth: "third",
    variant: "card",
    requiredIntegration: null,
    description: "Pronostico climatico actual de tu parcela",
  },
  suelo: {
    label: "Sensores de Suelo",
    icon: Layers,
    defaultSize: "1x1",
    defaultWidth: "third",
    variant: "card",
    requiredIntegration: "suelo",
    description: "pH, humedad, EC y temperatura por profundidad",
  },
  texto_libre: {
    label: "Nota de texto",
    icon: FileText,
    defaultSize: "2x1",
    defaultWidth: "full",
    variant: "seamless",
    requiredIntegration: null,
    description: "Bloque de notas libre con soporte basico de markdown",
    allowMultiple: true,
  },
  salud_planta: {
    label: "Salud de Planta",
    icon: Sprout,
    defaultSize: "1x1",
    defaultWidth: "third",
    variant: "card",
    requiredIntegration: null,
    description: "Planta animada que refleja la salud NDVI de tu parcela",
  },
  misiones: {
    label: "Misiones",
    icon: Target,
    defaultSize: "1x1",
    defaultWidth: "third",
    variant: "card",
    requiredIntegration: null,
    description: "Misiones diarias y semanales con progreso",
  },
  narrativa: {
    label: "Narrativa",
    icon: BookOpen,
    defaultSize: "2x1",
    defaultWidth: "two_thirds",
    variant: "card",
    requiredIntegration: null,
    description: "Feed narrativo con la vida de tu campo",
  },
  progresion: {
    label: "Progresion",
    icon: TrendingUp,
    defaultSize: "1x1",
    defaultWidth: "third",
    variant: "card",
    requiredIntegration: null,
    description: "XP, nivel, racha y logros recientes",
  },
};

export interface DashboardBlock {
  id: string;
  usuario_id: string;
  parcela_id: string | null;
  tipo_bloque: string;
  configuracion: Record<string, any> | null;
  orden: number;
  visible: boolean;
  vista: string | null;
  vista_id: string | null;
  created_at: string | null;
}

/** Legacy grid helpers — kept for backward compat */
export function getGridSpan(size: BlockSize): string {
  switch (size) {
    case "2x2":
      return "md:col-span-2 md:row-span-2";
    case "2x1":
      return "md:col-span-2";
    case "1x2":
      return "md:row-span-2";
    default:
      return "";
  }
}

export function getBlockMinHeight(size: BlockSize): string {
  switch (size) {
    case "2x2":
      return "min-h-[360px]";
    case "1x2":
      return "min-h-[360px]";
    case "2x1":
      return "min-h-[170px]";
    default:
      return "min-h-[170px]";
  }
}

/** Document-layout width classes for flex-wrap container (gap-4 = 1rem) */
export function getWidthClass(width: BlockWidth): string {
  switch (width) {
    case "two_thirds":
      return "w-full md:w-[calc(66.667%-0.333rem)]";
    case "half":
      return "w-full md:w-[calc(50%-0.5rem)]";
    case "third":
      return "w-full md:w-[calc(33.333%-0.667rem)]";
    default:
      return "w-full";
  }
}

const WIDTH_CYCLE: BlockWidth[] = ["full", "two_thirds", "half", "third"];

export function nextWidth(current: BlockWidth): BlockWidth {
  const idx = WIDTH_CYCLE.indexOf(current);
  return WIDTH_CYCLE[(idx + 1) % WIDTH_CYCLE.length];
}

/** Resolve the effective width for a block */
export function resolveBlockWidth(block: DashboardBlock): BlockWidth {
  const explicit = block.configuracion?.width as BlockWidth | undefined;
  if (explicit && WIDTH_CYCLE.includes(explicit)) return explicit;
  const def = BLOCK_TYPES[block.tipo_bloque];
  return def?.defaultWidth ?? "full";
}

/** Resolve the variant for a block */
export function resolveBlockVariant(block: DashboardBlock): "card" | "seamless" {
  return BLOCK_TYPES[block.tipo_bloque]?.variant ?? "card";
}
