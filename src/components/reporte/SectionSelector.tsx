import {
  Image, Map, BarChart3, TrendingUp, Hash,
  Minus, ExternalLink, Type, LayoutTemplate,
} from "lucide-react";

export interface SectionTypeOption {
  tipo: string;
  label: string;
  icon: typeof Type;
}

export const SECTION_TYPES: SectionTypeOption[] = [
  { tipo: "portada", label: "Portada", icon: LayoutTemplate },
  { tipo: "texto", label: "Texto", icon: Type },
  { tipo: "mapa", label: "Mapa", icon: Map },
  { tipo: "indice", label: "Indices", icon: BarChart3 },
  { tipo: "grafica", label: "Grafica", icon: TrendingUp },
  { tipo: "estadisticas", label: "Stats", icon: Hash },
  { tipo: "imagen", label: "Imagen", icon: Image },
  { tipo: "separador", label: "Separador", icon: Minus },
  { tipo: "cta", label: "CTA", icon: ExternalLink },
];

interface Props {
  onSelect: (tipo: string) => void;
  onClose: () => void;
  subtle?: boolean;
}

export function SectionSelector({ onSelect, onClose, subtle }: Props) {
  return (
    <div className={subtle ? "opacity-60 hover:opacity-100 transition-opacity duration-300" : ""}>
      {subtle && (
        <p className="text-xs text-muted-foreground text-center mb-3 font-medium">
          + Agregar seccion
        </p>
      )}
      <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 max-w-2xl mx-auto">
        {SECTION_TYPES.map((opt) => (
          <button
            key={opt.tipo}
            onClick={(e) => {
              e.stopPropagation();
              onSelect(opt.tipo);
              onClose();
            }}
            className="flex flex-col items-center justify-center gap-1.5 bg-white border border-gray-200 rounded-xl p-3 cursor-pointer transition-all duration-150 hover:border-green-400 hover:bg-green-50 hover:shadow-sm"
            style={{ minHeight: 80 }}
          >
            <opt.icon className="h-6 w-6 text-green-600" strokeWidth={1.5} />
            <span className="text-xs font-medium text-[#1a1a1a]">{opt.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
