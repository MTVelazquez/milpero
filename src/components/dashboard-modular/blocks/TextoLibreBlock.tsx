import { useState, useRef, useEffect, useCallback } from "react";
import { BLOCK_TYPES } from "../types";

interface Props {
  config: Record<string, any> | null;
  onSave: (newConfig: Record<string, any>) => void;
  onInsertWidget?: (tipo: string) => void;
  onRemoveEmpty?: () => void;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderMarkdown(text: string): string {
  let html = escapeHtml(text);
  html = html.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  html = html.replace(/(?<!\*)\*(?!\*)(.+?)(?<!\*)\*(?!\*)/g, "<em>$1</em>");
  html = html.replace(/\n/g, "<br />");
  return html;
}

/** Extract the current slash command from text at cursor position */
function getSlashCommand(text: string, cursorPos: number): string | null {
  const before = text.slice(0, cursorPos);
  const lastNewline = before.lastIndexOf("\n");
  const currentLine = before.slice(lastNewline + 1);
  if (currentLine.startsWith("/")) {
    return currentLine.slice(1);
  }
  return null;
}

const WIDGET_TYPES = Object.entries(BLOCK_TYPES).filter(
  ([, def]) => def.variant === "card"
);

export function TextoLibreBlock({ config, onSave, onInsertWidget, onRemoveEmpty }: Props) {
  const [editing, setEditing] = useState(false);
  const [content, setContent] = useState(config?.content ?? "");
  const [slashFilter, setSlashFilter] = useState<string | null>(null);
  const [slashIndex, setSlashIndex] = useState(0);
  const [menuFlipUp, setMenuFlipUp] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout>>();
  const menuRef = useRef<HTMLDivElement>(null);

  // Sync from config when it changes externally
  useEffect(() => {
    if (!editing) {
      setContent(config?.content ?? "");
    }
  }, [config?.content, editing]);

  // Auto-save with 1s debounce
  useEffect(() => {
    if (!editing) return;
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      onSave({ ...config, content });
    }, 1000);
    return () => clearTimeout(debounceRef.current);
  }, [content, editing]);

  const autoGrow = useCallback(() => {
    const ta = textareaRef.current;
    if (!ta) return;
    ta.style.height = "auto";
    ta.style.height = ta.scrollHeight + "px";
  }, []);

  useEffect(() => {
    if (editing && textareaRef.current) {
      textareaRef.current.focus();
      const len = textareaRef.current.value.length;
      textareaRef.current.setSelectionRange(len, len);
      autoGrow();
    }
  }, [editing, autoGrow]);

  const handleBlur = useCallback(
    (e: React.FocusEvent) => {
      // Don't blur if clicking on slash menu
      if (menuRef.current?.contains(e.relatedTarget as Node)) return;

      clearTimeout(debounceRef.current);
      setSlashFilter(null);

      if (!content.trim() && onRemoveEmpty) {
        onRemoveEmpty();
        return;
      }
      onSave({ ...config, content });
      setEditing(false);
    },
    [content, config, onSave, onRemoveEmpty]
  );

  const filteredWidgets = slashFilter !== null
    ? WIDGET_TYPES.filter(([tipo, def]) =>
        def.label.toLowerCase().includes(slashFilter.toLowerCase()) ||
        tipo.toLowerCase().includes(slashFilter.toLowerCase())
      )
    : [];

  // Flip menu upward if it would overflow the viewport
  useEffect(() => {
    if (!menuRef.current) return;
    const rect = menuRef.current.getBoundingClientRect();
    const overflows = rect.bottom > window.innerHeight - 8;
    setMenuFlipUp(overflows);
  }, [slashFilter, filteredWidgets.length]);

  const handleSelectWidget = useCallback(
    (tipo: string) => {
      // Remove the slash command text from content
      const ta = textareaRef.current;
      if (ta) {
        const cursor = ta.selectionStart;
        const before = content.slice(0, cursor);
        const lastNewline = before.lastIndexOf("\n");
        const cleaned = content.slice(0, lastNewline + 1) + content.slice(cursor);
        setContent(cleaned.trim());
        onSave({ ...config, content: cleaned.trim() });
      }
      setSlashFilter(null);
      onInsertWidget?.(tipo);
    },
    [content, config, onSave, onInsertWidget]
  );

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      const val = e.target.value;
      setContent(val);
      autoGrow();

      const cursor = e.target.selectionStart;
      const cmd = getSlashCommand(val, cursor);
      if (cmd !== null) {
        setSlashFilter(cmd);
        setSlashIndex(0);
      } else {
        setSlashFilter(null);
      }
    },
    [autoGrow]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (slashFilter === null || filteredWidgets.length === 0) return;

      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSlashIndex((i) => Math.min(i + 1, filteredWidgets.length - 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSlashIndex((i) => Math.max(i - 1, 0));
      } else if (e.key === "Enter") {
        e.preventDefault();
        handleSelectWidget(filteredWidgets[slashIndex][0]);
      } else if (e.key === "Escape") {
        setSlashFilter(null);
      }
    },
    [slashFilter, filteredWidgets, slashIndex, handleSelectWidget]
  );

  if (editing) {
    return (
      <div className="relative">
        <textarea
          ref={textareaRef}
          value={content}
          onChange={handleChange}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          placeholder="Escribe algo o usa / para insertar un bloque..."
          className="w-full resize-none bg-transparent text-[#1a1a1a] placeholder:text-gray-300 focus:outline-none"
          style={{ fontSize: "15px", lineHeight: "1.7", fontFamily: "inherit" }}
        />

        {/* Slash command menu */}
        {slashFilter !== null && filteredWidgets.length > 0 && (
          <div
            ref={menuRef}
            className={`absolute left-0 z-50 w-64 rounded-lg border bg-white shadow-lg py-1 max-h-60 overflow-y-auto ${menuFlipUp ? "bottom-full mb-1" : "mt-1"}`}
            style={{ borderColor: "#e8f5e9" }}
          >
            {filteredWidgets.map(([tipo, def], i) => {
              const Icon = def.icon;
              return (
                <button
                  key={tipo}
                  className="w-full flex items-center gap-3 px-3 py-2 text-left text-sm transition-colors"
                  style={{
                    background: i === slashIndex ? "#f8faf5" : "transparent",
                  }}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    handleSelectWidget(tipo);
                  }}
                  onMouseEnter={() => setSlashIndex(i)}
                >
                  <div
                    className="w-7 h-7 rounded flex items-center justify-center flex-shrink-0"
                    style={{ background: "#e8f5e9" }}
                  >
                    <Icon className="h-3.5 w-3.5" style={{ color: "#2e7d32" }} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#1a1a1a]">{def.label}</p>
                    <p className="text-[10px] text-[#888] truncate">{def.description}</p>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  if (!content) {
    return (
      <div
        className="w-full flex items-start cursor-text py-1"
        onClick={() => setEditing(true)}
      >
        <p className="text-gray-300" style={{ fontSize: "15px", lineHeight: "1.7" }}>
          Escribe algo o usa / para insertar un bloque...
        </p>
      </div>
    );
  }

  return (
    <div
      className="w-full cursor-text text-[#1a1a1a] rounded py-1"
      style={{ fontSize: "15px", lineHeight: "1.7", fontFamily: "inherit" }}
      onClick={() => setEditing(true)}
      dangerouslySetInnerHTML={{ __html: renderMarkdown(content) }}
    />
  );
}
