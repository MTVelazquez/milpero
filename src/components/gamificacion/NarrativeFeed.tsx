import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NarrativeEvent } from "./NarrativeEvent";
import type { EventoNarrativo } from "@/types/gamificacion";

interface NarrativeFeedProps {
  eventos: EventoNarrativo[];
  onMarkRead?: (id: string) => void;
  onMarkAllRead?: () => void;
  maxEvents?: number;
}

type FilterKey = 'todo' | 'alertas' | 'logros' | 'misiones';

export function NarrativeFeed({ eventos, onMarkRead, onMarkAllRead, maxEvents = 10 }: NarrativeFeedProps) {
  const [filter, setFilter] = useState<FilterKey>('todo');

  const filtered = filter === 'todo'
    ? eventos
    : filter === 'alertas'
    ? eventos.filter((e) => e.tipo === 'alerta' || e.tipo === 'alert')
    : filter === 'logros'
    ? eventos.filter((e) => e.tipo === 'level_up' || e.tipo === 'logro')
    : eventos.filter((e) => e.tipo === 'mision' || e.tipo === 'mission');

  const displayed = filtered.slice(0, maxEvents);
  const unreadCount = eventos.filter((e) => !e.leido).length;

  if (eventos.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-sm text-muted-foreground">
          Tu campo aun no tiene historia. Las narrativas apareceran conforme uses SmartGrow.
        </p>
      </div>
    );
  }

  const filters: { key: FilterKey; label: string }[] = [
    { key: 'todo', label: 'Todo' },
    { key: 'alertas', label: 'Alertas' },
    { key: 'logros', label: 'Logros' },
    { key: 'misiones', label: 'Misiones' },
  ];

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between mb-2">
        <h4 className="text-sm font-bold text-foreground">La Vida de tu Campo</h4>
        <div className="flex items-center gap-2">
          {unreadCount > 0 && onMarkAllRead && (
            <button
              onClick={onMarkAllRead}
              className="text-[10px] font-medium text-primary hover:underline"
            >
              Marcar todo leido
            </button>
          )}
          <span className="text-[10px] text-muted-foreground">
            {unreadCount} sin leer
          </span>
        </div>
      </div>

      {/* Filter pills */}
      <div className="flex gap-1 mb-2">
        {filters.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className="text-[10px] font-medium px-2 py-1 rounded-full transition-colors"
            style={{
              background: filter === f.key ? "#e8f5e9" : "transparent",
              color: filter === f.key ? "#2e7d32" : "#9e9e9e",
            }}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="space-y-1">
        <AnimatePresence mode="popLayout">
          {displayed.map((evento) => (
            <motion.div
              key={evento.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <NarrativeEvent
                tipo={evento.tipo}
                titulo={evento.titulo}
                narrativa={evento.narrativa}
                severidad={evento.severidad}
                leido={evento.leido}
                createdAt={evento.created_at}
                onClick={() => !evento.leido && onMarkRead?.(evento.id)}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
