// ── Types ──

export interface Plan {
  id: string;
  name: string;
  subtitle: string;
  badge?: string;
  badgeColor?: 'primary' | 'secondary' | 'muted';
  featured?: boolean;
  annualPrice: number | null;
  monthlyPrice: number | null;
  freeLabel?: string;
  freeSubLabel?: string;
  quoteLabel?: string;
  quoteSubLabel?: string;
  cta: string;
  ctaVariant: 'outline' | 'default';
  ctaAction: 'register' | 'start' | 'contact';
  features: string[];
}

export interface SensorKit {
  id: string;
  name: string;
  description: string;
  price: string;
}

export interface PremiumService {
  id: string;
  name: string;
  description: string;
  price: string;
}

export interface CompareRow {
  label: string;
  values: [string, string, string, string];
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

// ── Hectare tiers ──

export type HectareTier = '10' | '30' | '50' | '100' | '200';

export interface TierPricing {
  monthly: number;
  annual: number;
  daily: number;
}

export const hectareLabels: Record<HectareTier, string> = {
  '10': 'Hasta 10 ha',
  '30': '10 a 30 ha',
  '50': '30 a 50 ha',
  '100': '50 a 100 ha',
  '200': '100 a 200 ha',
};

export const hectareValues: Record<HectareTier, number> = {
  '10': 10,
  '30': 30,
  '50': 50,
  '100': 100,
  '200': 200,
};

export const hectarePricing: Record<'basico' | 'pro', Record<HectareTier, TierPricing | null>> = {
  basico: {
    '10':  { monthly: 299,  annual: 2990,  daily: 10 },
    '30':  { monthly: 599,  annual: 5990,  daily: 20 },
    '50':  { monthly: 999,  annual: 9990,  daily: 33 },
    '100': { monthly: 1699, annual: 16990, daily: 57 },
    '200': null, // Básico no disponible para 100-200 ha
  },
  pro: {
    '10':  { monthly: 599,   annual: 5990,   daily: 20 },
    '30':  { monthly: 1199,  annual: 11990,  daily: 40 },
    '50':  { monthly: 1999,  annual: 19990,  daily: 67 },
    '100': { monthly: 3399,  annual: 33990,  daily: 113 },
    '200': { monthly: 5499,  annual: 54990,  daily: 183 },
  },
};

// Pro extra tier ya no es necesario, está integrado en hectarePricing.pro['200']

// ── ROI data ──

export interface ROIData {
  ha: number;
  production: number;
}

export const roiData: Record<HectareTier, ROIData> = {
  '10':  { ha: 10,  production: 400000 },
  '30':  { ha: 30,  production: 1200000 },
  '50':  { ha: 50,  production: 2000000 },
  '100': { ha: 100, production: 4000000 },
  '200': { ha: 200, production: 8000000 },
};

// ── Plans (base definitions — prices overridden dynamically) ──

export const plans: Plan[] = [
  {
    id: 'community',
    name: 'Comunidad',
    subtitle: 'Hasta 10 hectáreas',
    annualPrice: null,
    monthlyPrice: null,
    freeLabel: 'Gratis',
    freeSubLabel: 'Para siempre — sin tarjeta',
    cta: 'Comenzar gratis',
    ctaVariant: 'outline',
    ctaAction: 'register',
    features: [
      '1 terreno real',
      '1 imagen satelital al mes',
      'Mapa de salud de tu cultivo',
      'Solo alertas críticas',
      'Historial de 30 días',
      '1 usuario',
    ],
  },
  {
    id: 'basic',
    name: 'Básico',
    subtitle: 'Hasta 100 hectáreas',
    badge: 'Recomendado',
    badgeColor: 'primary',
    featured: true,
    annualPrice: 2990,
    monthlyPrice: 299,
    cta: 'Proteger mi campo →',
    ctaVariant: 'default',
    ctaAction: 'start',
    features: [
      'Hasta 5 terrenos',
      'Imágenes satelitales semanales',
      'Mapas de salud, agua y vigor del cultivo',
      'Todas las alertas',
      'Historial de 12 meses',
      'Reportes PDF mensual + Excel',
      'Alertas automáticas',
      'Soporte por WhatsApp (72h)',
      '2 usuarios',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    subtitle: 'Hasta 200 hectáreas',
    badge: 'Más completo',
    badgeColor: 'secondary',
    annualPrice: 5990,
    monthlyPrice: 599,
    cta: 'Mejorar →',
    ctaVariant: 'default',
    ctaAction: 'start',
    features: [
      'Terrenos ilimitados',
      'Imágenes cada 5 días',
      'Análisis completo: salud, agua, vigor y temperatura',
      'Alertas + predicciones',
      'Historial de 3 años',
      '##STORYMAP##', // placeholder replaced in UI with "Nuevo" badge
      'Reportes cada 15 días + Excel + GeoJSON',
      'Sensores IoT (se compran aparte)',
      'Alertas y acciones automáticas',
      'Soporte prioritario 24–48h',
      '5 usuarios',
      'Conexión con otros sistemas (API)',
    ],
  },
  {
    id: 'cooperative',
    name: 'Cooperativa',
    subtitle: '200+ hectáreas',
    badge: 'A medida',
    badgeColor: 'muted',
    annualPrice: null,
    monthlyPrice: null,
    quoteLabel: 'Cotización',
    quoteSubLabel: 'Desde $69,990 MXN/año',
    cta: 'Contactar',
    ctaVariant: 'outline',
    ctaAction: 'contact',
    features: [
      'Todo lo del plan Pro',
      'Instalación de sensores incluida',
      'Panel multi-finca',
      'Servicios premium de consultoría',
      'Terrenos y usuarios ilimitados',
      'Soporte dedicado con SLA',
      'Capacitación en campo',
      'StoryMaps ejecutivos',
    ],
  },
];

// ── Sensor Kits ──

export const sensorKits: SensorKit[] = [
  {
    id: 'humidity',
    name: 'Kit Humedad',
    description: 'Sensor + gateway',
    price: 'Desde $2,500 MXN',
  },
  {
    id: 'soil-complete',
    name: 'Kit Suelo Completo',
    description: 'Humedad + pH + conductividad + temperatura',
    price: 'Desde $5,500 MXN',
  },
  {
    id: 'weather',
    name: 'Kit Clima',
    description: 'Estación meteorológica',
    price: 'Desde $8,000 MXN',
  },
];

// ── Premium Services ──

export const premiumServices: PremiumService[] = [
  {
    id: 'executive-reports',
    name: 'Reportes Ejecutivos Interactivos',
    description: 'Mapas interactivos y análisis visual de tus terrenos. Ideal para presentar a inversionistas o bancos.',
    price: 'Desde $15,000 MXN',
  },
  {
    id: 'soil-study',
    name: 'Estudios de Aptitud de Suelo',
    description: 'Análisis 3D de tu terreno para saber dónde plantar, dónde mejorar y dónde no invertir.',
    price: 'Desde $30,000 MXN',
  },
  {
    id: 'eudr-cert',
    name: 'Certificación EUDR (Exportación a Europa)',
    description: 'Documentación geoespacial de no-deforestación requerida para exportar aguacate a la Unión Europea.',
    price: 'Desde $50,000 MXN',
  },
  {
    id: 'field-forms',
    name: 'Formularios de Campo Digitales',
    description: 'Formularios GPS para que tus técnicos registren inspecciones, plagas y actividades desde el celular.',
    price: 'Desde $10,000 MXN',
  },
];

// ── Compare Table ──

export const compareRows: CompareRow[] = [
  { label: 'Usuarios', values: ['1', '2', '5', 'Ilimitado'] },
  { label: 'Terrenos', values: ['1', '5', 'Ilimitado', 'Ilimitado'] },
  { label: 'Imágenes satelitales', values: ['1/mes', 'Semanales', 'Cada 5 días', 'Cada 5 días'] },
  { label: 'Análisis disponibles', values: ['Salud del cultivo', 'Salud + agua + vigor', 'Completo + temperatura', 'Completo + temperatura'] },
  { label: 'Sensores IoT', values: ['—', '—', '✓ (se compran aparte)', '✓ (incluye instalación)'] },
  { label: 'Alertas', values: ['Solo críticas', 'Todas', 'Todas + predicciones', 'Todas + predicciones'] },
  { label: 'Automatizaciones', values: ['—', 'Básicas', 'Avanzadas', 'Avanzadas + API'] },
  { label: 'Historial', values: ['30 días', '12 meses', '3 años', '5 años'] },
  { label: 'Descargas', values: ['—', 'PDF + Excel', 'CSV + GeoJSON + PDF + Excel', 'Todo'] },
  { label: 'Soporte', values: ['FAQ', 'WhatsApp 72h', 'Prioritario 24–48h', 'Dedicado + SLA'] },
  { label: 'Servicios premium', values: ['—', '—', '—', '✓ Acceso a consultoría'] },
];

// ── FAQs ──

export const faqs: FAQ[] = [
  {
    id: 'billing',
    question: '¿Cómo funciona la facturación?',
    answer: 'Puedes elegir facturación mensual o anual. El plan anual incluye 2 meses gratis. Puedes cambiar o cancelar en cualquier momento. Los impuestos no están incluidos.',
  },
  {
    id: 'sensors',
    question: '¿Los sensores IoT están incluidos en el precio?',
    answer: 'No. Los sensores se compran por separado e incluyen hardware + gateway. El plan Pro incluye la integración con la plataforma. El plan Cooperativa incluye instalación.',
  },
  {
    id: 'upgrade',
    question: '¿Puedo cambiar de plan después?',
    answer: 'Sí, puedes actualizar o degradar tu plan en cualquier momento. Los cambios se reflejan en tu próximo ciclo de facturación.',
  },
  {
    id: 'data',
    question: '¿Qué pasa con mis datos si cancelo?',
    answer: 'Tus datos permanecen disponibles por 30 días después de la cancelación. Puedes exportar toda tu información antes de que se eliminen.',
  },
  {
    id: 'academia',
    question: '¿Ofrecen descuentos para universidades u ONGs?',
    answer: 'Sí. Contáctanos con documentación oficial de tu institución para acceder a un 50% de descuento sobre el plan Pro.',
  },
  {
    id: 'support',
    question: '¿Qué incluye el soporte técnico?',
    answer: 'Nuestro soporte cubre dudas sobre uso de la plataforma, resolución de problemas técnicos y guías de buenas prácticas. Los tiempos de respuesta varían según tu plan.',
  },
  {
    id: 'custom',
    question: '¿Ofrecen soluciones personalizadas?',
    answer: 'Sí, para el plan Cooperativa podemos crear soluciones a medida, incluyendo integraciones específicas, módulos personalizados y capacitación en sitio.',
  },
  {
    id: 'hectares',
    question: '¿Qué pasa si mi terreno es más grande que el rango de mi plan?',
    answer: 'Puedes contratar hectáreas adicionales como addon o mejorar tu plan. Los precios se ajustan automáticamente según el rango de hectáreas que selecciones.',
  },
];
