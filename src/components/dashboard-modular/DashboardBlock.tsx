import { useState, forwardRef } from "react";
import {
  MoreHorizontal,
  Eye,
  EyeOff,
  Trash2,
  GripVertical,
  Columns,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  BLOCK_TYPES,
  resolveBlockWidth,
  resolveBlockVariant,
  nextWidth,
  getWidthClass,
  type DashboardBlock as DashboardBlockType,
} from "./types";

interface Props {
  block: DashboardBlockType;
  children: React.ReactNode;
  onUpdate: (updates: Partial<DashboardBlockType>) => void;
  onRemove: () => void;
  parcelaName?: string | null;
  dragHandleProps?: Record<string, any>;
  dragHandleRef?: (el: HTMLElement | null) => void;
  isDragging?: boolean;
  style?: React.CSSProperties;
}

export const DashboardBlock = forwardRef<HTMLDivElement, Props>(
  function DashboardBlock(
    { block, children, onUpdate, onRemove, parcelaName, dragHandleProps, dragHandleRef, isDragging, style },
    ref
  ) {
    const [hovered, setHovered] = useState(false);
    const [confirmDelete, setConfirmDelete] = useState(false);
    const typeDef = BLOCK_TYPES[block.tipo_bloque];
    const variant = resolveBlockVariant(block);
    const width = resolveBlockWidth(block);
    const Icon = typeDef?.icon;

    const cycleWidth = () => {
      const next = nextWidth(width);
      onUpdate({
        configuracion: { ...block.configuracion, width: next },
      });
    };

    // ── Seamless variant (text blocks) ──────────────────────────
    if (variant === "seamless") {
      return (
        <div
          ref={ref}
          className={`relative group ${getWidthClass(width)}`}
          style={{
            ...style,
            zIndex: isDragging ? 50 : undefined,
            ...(isDragging
              ? {
                  border: "2px solid #a6d96a",
                  borderRadius: "12px",
                  boxShadow: "0 12px 32px rgba(46,125,50,0.18)",
                  background: "#fff",
                  cursor: "grabbing",
                }
              : {}),
          }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          {/* Hover toolbar */}
          <div
            className="flex items-center gap-1 mb-1 transition-opacity"
            style={{ opacity: hovered || isDragging ? 1 : 0, height: "24px" }}
          >
            <div
              ref={dragHandleRef}
              {...dragHandleProps}
              className="p-0.5 rounded hover:bg-black/5 cursor-grab"
              style={{ cursor: isDragging ? "grabbing" : "grab" }}
            >
              <GripVertical className="h-3.5 w-3.5 text-[#aaa]" />
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  className="p-0.5 rounded hover:bg-black/5"
                  onPointerDown={(e) => e.stopPropagation()}
                >
                  <MoreHorizontal className="h-3.5 w-3.5 text-[#aaa]" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-44">
                <DropdownMenuItem onClick={() => setConfirmDelete(true)} className="gap-2 text-xs text-destructive focus:text-destructive">
                  <Trash2 className="h-3.5 w-3.5" />
                  Eliminar
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Content — no card, no border */}
          <div className="block-content px-1">{children}</div>

          <AlertDialog open={confirmDelete} onOpenChange={setConfirmDelete}>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Eliminar bloque</AlertDialogTitle>
                <AlertDialogDescription>
                  Esta accion no se puede deshacer. El bloque sera eliminado permanentemente.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancelar</AlertDialogCancel>
                <AlertDialogAction onClick={onRemove} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                  Eliminar
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      );
    }

    // ── Card variant (widget blocks) ────────────────────────────
    const widthLabel = width === "full" ? "completo" : width === "two_thirds" ? "2/3" : width === "half" ? "mitad" : "tercio";

    return (
      <div
        ref={ref}
        className={`bg-white rounded-xl overflow-hidden transition-shadow duration-200 flex flex-col min-h-[170px] ${getWidthClass(width)}`}
        style={{
          border: isDragging ? "2px solid #a6d96a" : "1px solid #e8f5e9",
          boxShadow: isDragging
            ? "0 12px 32px rgba(46,125,50,0.18)"
            : hovered
              ? "0 4px 16px rgba(0,0,0,0.06)"
              : "0 1px 3px rgba(0,0,0,0.03)",
          cursor: isDragging ? "grabbing" : undefined,
          ...style,
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Header */}
        <div
          ref={dragHandleRef}
          {...dragHandleProps}
          className="flex items-center justify-between px-4 py-3 border-b border-[#e8f5e9] transition-colors duration-150"
          style={{
            cursor: isDragging ? "grabbing" : "grab",
            background: isDragging ? "#f0fdf4" : hovered ? "#fafdfb" : "transparent",
          }}
        >
          <div className="flex items-center gap-2 min-w-0">
            <GripVertical
              className="h-3.5 w-3.5 flex-shrink-0 transition-all duration-150"
              style={{
                opacity: hovered || isDragging ? 1 : 0.12,
                color: hovered || isDragging ? "#2e7d32" : "#4a4a4a",
              }}
            />
            {Icon && (
              <Icon className="h-3.5 w-3.5 flex-shrink-0" style={{ color: "#2e7d32" }} />
            )}
            <span className="text-xs font-semibold text-[#1a1a1a] truncate">
              {typeDef?.label ?? block.tipo_bloque}
            </span>
            {parcelaName && (
              <span
                className="text-[10px] font-medium px-1.5 py-0.5 rounded-full truncate max-w-[120px]"
                style={{ background: "#e8f5e9", color: "#2e7d32" }}
              >
                {parcelaName}
              </span>
            )}
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                className="h-6 w-6 flex items-center justify-center rounded-md transition-colors hover:bg-[#f8faf5]"
                style={{ opacity: hovered ? 1 : 0.3 }}
                onPointerDown={(e) => e.stopPropagation()}
              >
                <MoreHorizontal className="h-3.5 w-3.5 text-[#4a4a4a]" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-44">
              <DropdownMenuItem onClick={cycleWidth} className="gap-2 text-xs">
                <Columns className="h-3.5 w-3.5" />
                Ancho: {widthLabel}
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => onUpdate({ visible: !block.visible })}
                className="gap-2 text-xs"
              >
                {block.visible ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                {block.visible ? "Ocultar" : "Mostrar"}
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => setConfirmDelete(true)}
                className="gap-2 text-xs text-destructive focus:text-destructive"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Eliminar bloque
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Content */}
        <div className="block-content p-4 flex-1 overflow-auto">{children}</div>

        <AlertDialog open={confirmDelete} onOpenChange={setConfirmDelete}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Eliminar bloque</AlertDialogTitle>
              <AlertDialogDescription>
                Esta accion no se puede deshacer. El bloque sera eliminado permanentemente.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancelar</AlertDialogCancel>
              <AlertDialogAction onClick={onRemove} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                Eliminar
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    );
  }
);
