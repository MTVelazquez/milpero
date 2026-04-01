import { useState, useRef, useCallback } from "react";
import { Plus, FileText, ChevronRight, MapPin, X } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { BLOCK_TYPES } from "./types";

const NO_PARCELA = new Set(["alertas", "tareas", "texto_libre"]);

interface Parcela {
  id: string;
  nombre: string;
  cultivo?: string | null;
}

interface Props {
  existingTypes: string[];
  parcelas: Parcela[];
  onInsert: (tipoBloque: string, parcelaId?: string) => void;
}

export function InsertDivider({ existingTypes, parcelas, onInsert }: Props) {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [submenuTipo, setSubmenuTipo] = useState<string | null>(null);
  const [submenuTop, setSubmenuTop] = useState(0);
  const popoverRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const needsParcelaPicker = (tipo: string) =>
    !NO_PARCELA.has(tipo) && parcelas.length > 1;

  const cancelClose = useCallback(() => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }, []);

  const scheduleClose = useCallback(() => {
    cancelClose();
    closeTimer.current = setTimeout(() => setSubmenuTipo(null), 180);
  }, [cancelClose]);

  const handleItemHover = useCallback(
    (tipo: string, e: React.MouseEvent<HTMLDivElement>) => {
      cancelClose();
      setSubmenuTipo(tipo);
      if (popoverRef.current) {
        const popoverRect = popoverRef.current.getBoundingClientRect();
        const itemRect = e.currentTarget.getBoundingClientRect();
        setSubmenuTop(itemRect.top - popoverRect.top);
      }
    },
    [cancelClose]
  );

  const handleSelect = (tipo: string) => {
    if (needsParcelaPicker(tipo)) return;
    onInsert(tipo, !NO_PARCELA.has(tipo) && parcelas.length === 1 ? parcelas[0].id : undefined);
    close();
  };

  const handleParcelaSelect = (tipo: string, parcelaId: string) => {
    onInsert(tipo, parcelaId);
    close();
  };

  const close = () => {
    cancelClose();
    setOpen(false);
    setSubmenuTipo(null);
    setHovered(false);
  };

  return (
    <div
      className="relative w-full flex items-center"
      style={{ height: "28px" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => !open && setHovered(false)}
    >
      <div
        className="w-full flex items-center transition-opacity"
        style={{ opacity: hovered || open ? 1 : 0 }}
      >
        <div className="flex-1 h-px" style={{ background: "#c5e1a5" }} />
        <Popover
          open={open}
          onOpenChange={(o) => {
            if (!o) close();
            else setOpen(true);
          }}
        >
          <PopoverTrigger asChild>
            <button
              className="mx-2 w-6 h-6 rounded-full flex items-center justify-center border transition-colors"
              style={{
                borderColor: open ? "#2e7d32" : "#c5e1a5",
                background: open ? "#e8f5e9" : "#fff",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "#2e7d32";
              }}
              onMouseLeave={(e) => {
                if (!open) e.currentTarget.style.borderColor = "#c5e1a5";
              }}
            >
              <Plus className="h-3 w-3" style={{ color: "#2e7d32" }} />
            </button>
          </PopoverTrigger>
          <PopoverContent
            ref={popoverRef}
            className="w-80 p-0 flex flex-col"
            align="center"
            style={{ maxHeight: "min(360px, 60vh)", overflow: "visible" }}
          >
            {/* Scrollable list */}
            <div className="flex-1 overflow-y-auto p-1.5">
              {/* Text block */}
              <button
                onClick={() => handleSelect("texto_libre")}
                className="w-full flex items-center gap-2.5 rounded-lg px-3 py-2 text-left transition-colors hover:bg-[#f8faf5]"
              >
                <FileText className="h-3.5 w-3.5 flex-shrink-0" style={{ color: "#2e7d32" }} />
                <div className="min-w-0">
                  <p className="text-sm font-medium text-[#1a1a1a]">Texto</p>
                  <p className="text-[10px] text-[#888]">Bloque de texto libre</p>
                </div>
              </button>

              <div className="h-px mx-2 my-1" style={{ background: "#e8f5e9" }} />

              {/* Widget options */}
              {Object.entries(BLOCK_TYPES)
                .filter(([, def]) => def.variant === "card")
                .map(([tipo, def]) => {
                  const Icon = def.icon;
                  const alreadyAdded = !def.allowMultiple && existingTypes.includes(tipo);
                  const hasSub = needsParcelaPicker(tipo);

                  return (
                    <div
                      key={tipo}
                      onMouseEnter={(e) => hasSub && !alreadyAdded && handleItemHover(tipo, e)}
                      onMouseLeave={() => hasSub && scheduleClose()}
                    >
                      <button
                        disabled={alreadyAdded}
                        onClick={() => handleSelect(tipo)}
                        className="w-full flex items-center gap-2.5 rounded-lg px-3 py-2 text-left transition-colors hover:bg-[#f8faf5] disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        <Icon className="h-3.5 w-3.5 flex-shrink-0" style={{ color: "#2e7d32" }} />
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium text-[#1a1a1a]">{def.label}</p>
                          <p className="text-[10px] text-[#888] truncate">{def.description}</p>
                        </div>
                        {hasSub && !alreadyAdded && (
                          <ChevronRight className="h-3 w-3 text-[#aaa] flex-shrink-0" />
                        )}
                      </button>
                    </div>
                  );
                })}
            </div>

            {/* Submenu: parcela picker — rendered outside the scroll container */}
            {submenuTipo && (
              <div
                className="absolute w-56 rounded-lg border bg-white shadow-lg py-1 z-50 max-h-60 overflow-y-auto"
                style={{
                  left: "100%",
                  top: submenuTop,
                  marginLeft: 4,
                  borderColor: "#e8f5e9",
                }}
                onMouseEnter={cancelClose}
                onMouseLeave={scheduleClose}
              >
                <p className="px-3 py-1.5 text-[10px] font-semibold text-[#888] uppercase tracking-wider">
                  Parcela
                </p>
                {parcelas.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => handleParcelaSelect(submenuTipo, p.id)}
                    className="w-full flex items-center gap-2.5 rounded-lg px-3 py-2 text-left transition-colors hover:bg-[#f8faf5]"
                  >
                    <MapPin className="h-3.5 w-3.5 flex-shrink-0" style={{ color: "#2e7d32" }} />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[#1a1a1a] truncate">{p.nombre}</p>
                      {p.cultivo && (
                        <p className="text-[10px] text-[#888] truncate">{p.cultivo}</p>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            )}

            {/* Fixed close button at bottom */}
            <div className="border-t px-1.5 py-1.5" style={{ borderColor: "#e8f5e9" }}>
              <button
                onClick={close}
                className="w-full flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-[#888] transition-colors hover:bg-[#f8faf5] hover:text-[#4a4a4a]"
              >
                <X className="h-3 w-3" />
                Cerrar menu
              </button>
            </div>
          </PopoverContent>
        </Popover>
        <div className="flex-1 h-px" style={{ background: "#c5e1a5" }} />
      </div>
    </div>
  );
}
