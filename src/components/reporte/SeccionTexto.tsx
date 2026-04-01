import { Leaf, AlertTriangle, Bell } from "lucide-react";

interface Props {
  contenido: {
    markdown?: string;
  };
  progress?: number;
}

function renderMarkdown(md: string): string {
  return md
    .replace(/^### (.+)$/gm, '<h3 class="text-xl font-semibold mt-6 mb-2">$1</h3>')
    .replace(/^## (.+)$/gm, '<h2 class="text-2xl font-semibold mt-8 mb-3">$1</h2>')
    .replace(/^# (.+)$/gm, '<h1 class="text-3xl font-bold mt-8 mb-4">$1</h1>')
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/^---$/gm, '<div class="gold-accent-line my-6" style="width:100%;max-width:120px"></div>')
    .replace(/^\d+\.\s+(.+)$/gm, '<li class="ml-4 list-decimal">$1</li>')
    .replace(/^- (.+)$/gm, '<li class="ml-4 list-disc">$1</li>')
    .replace(/\n\n/g, "</p><p>")
    .replace(/^(?!<[hludl])/, "<p>")
    .concat("</p>");
}

export function SeccionTexto({ contenido, progress = 1 }: Props) {
  const md = contenido.markdown || "";
  const html = renderMarkdown(md);

  const isCleanState = md.includes("Sin alertas activas") || md.includes("buen estado");
  const isAlert = md.includes("## Alertas");
  const isGoodDiag = md.includes("buen estado") && !isAlert;
  const isBadDiag = (md.includes("estres") || md.includes("atencion urgente")) && !isAlert;

  // Determine accent color for left border
  let accentColor = "var(--sg-secondary)";
  if (isCleanState || isGoodDiag) accentColor = "#2d7a3f";
  else if (isBadDiag) accentColor = "var(--sg-warning, #d4973b)";
  else if (isAlert) accentColor = "var(--sg-danger, #c44536)";

  // Pick diagnostic icon
  const DiagIcon = isAlert ? Bell : isBadDiag ? AlertTriangle : Leaf;
  const iconColor = isAlert ? "var(--sg-danger, #c44536)" : isBadDiag ? "var(--sg-warning, #d4973b)" : "#2d7a3f";

  if (isCleanState) {
    return (
      <div
        className="glass-panel-accent px-8 py-10"
        style={{ borderLeft: `4px solid ${accentColor}` }}
      >
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-4">
            <Leaf className="h-10 w-10" style={{ color: "#2d7a3f" }} />
            <svg width="80" height="80" viewBox="0 0 48 48" fill="none">
              <circle
                cx="24" cy="24" r="22"
                stroke="#2d7a3f" strokeWidth="2" fill="rgba(45,122,63,0.06)"
                strokeDasharray="138"
                strokeDashoffset={0}
              />
              <path
                d="M14 24 L21 31 L34 18"
                stroke="#2d7a3f" strokeWidth="3"
                strokeLinecap="round" strokeLinejoin="round"
                fill="none"
                strokeDasharray="48"
                strokeDashoffset={0}
              />
            </svg>
          </div>
          <div>
            <div
              className="prose prose-xl max-w-none leading-relaxed text-center"
              style={{ color: "var(--sg-on-surface)", fontFamily: "var(--sg-font-sans)" }}
              dangerouslySetInnerHTML={{ __html: html }}
            />
          </div>
        </div>
      </div>
    );
  }

  const panelClass = isAlert ? "glass-panel-warning" : isBadDiag ? "glass-panel-warning" : "glass-panel";

  return (
    <div
      className={`${panelClass} px-8 py-10`}
      style={{ borderLeft: `4px solid ${accentColor}` }}
    >
      <div className="flex gap-5">
        {/* Diagnostic icon column */}
        <div className="flex-shrink-0 pt-1">
          <DiagIcon
            className="h-6 w-6"
            strokeWidth={1.8}
            style={{ color: iconColor }}
          />
        </div>
        <div className="flex-1 min-w-0">
          <div
            className="prose prose-xl max-w-none leading-relaxed"
            style={{ color: "var(--sg-on-surface)", fontFamily: "var(--sg-font-sans)" }}
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </div>
      </div>
    </div>
  );
}
