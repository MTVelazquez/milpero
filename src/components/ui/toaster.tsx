import * as React from "react";
import { useToast } from "@/hooks/use-toast";
import {
  Toast,
  ToastProvider,
  ToastViewport,
} from "@/components/ui/toast";
import { Check, X, AlertTriangle, Sprout } from "lucide-react";

function ToastIcon({ variant }: { variant?: string }) {
  if (variant === "destructive") {
    return (
      <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#d73027]">
        <X className="h-3.5 w-3.5 text-white" strokeWidth={3} />
      </div>
    );
  }
  if (variant === "warning") {
    return (
      <div className="flex h-6 w-6 shrink-0 items-center justify-center">
        <AlertTriangle className="h-5 w-5 text-[#e07c3a] fill-[#e07c3a]/20" strokeWidth={2.5} />
      </div>
    );
  }
  if (variant === "info") {
    return (
      <div className="flex h-6 w-6 shrink-0 items-center justify-center">
        <Sprout className="h-5 w-5 text-[#2e7d32]" strokeWidth={2.5} />
      </div>
    );
  }
  // default = success
  return (
    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1a9850]">
      <Check className="h-3.5 w-3.5 text-white" strokeWidth={3} />
    </div>
  );
}

const VARIANT_STYLES: Record<string, { bg: string; borderLeft: string; borderColor: string; progressColor: string }> = {
  default: {
    bg: "#f0faf2",
    borderLeft: "3px solid #1a9850",
    borderColor: "rgba(26, 152, 80, 0.2)",
    progressColor: "rgba(26, 152, 80, 0.3)",
  },
  destructive: {
    bg: "#fef5f4",
    borderLeft: "3px solid #d73027",
    borderColor: "rgba(215, 48, 39, 0.2)",
    progressColor: "rgba(215, 48, 39, 0.3)",
  },
  warning: {
    bg: "#fef9f4",
    borderLeft: "3px solid #e07c3a",
    borderColor: "rgba(224, 124, 58, 0.2)",
    progressColor: "rgba(224, 124, 58, 0.3)",
  },
  info: {
    bg: "#faf8f5",
    borderLeft: "3px solid #2e7d32",
    borderColor: "rgba(46, 125, 50, 0.2)",
    progressColor: "rgba(46, 125, 50, 0.3)",
  },
};

const TOAST_DURATION = 4000;

export function Toaster() {
  const { toasts } = useToast();

  return (
    <ToastProvider duration={TOAST_DURATION}>
      {toasts.map(function ({ id, title, description, action, variant, ...props }) {
        const v = (variant as string) || "default";
        const styles = VARIANT_STYLES[v] || VARIANT_STYLES.default;

        return (
          <Toast
            key={id}
            {...props}
            className="smartgrow-toast"
            style={{
              background: styles.bg,
              borderLeft: styles.borderLeft,
              border: `1px solid ${styles.borderColor}`,
              borderLeftWidth: "3px",
              borderLeftStyle: "solid",
              borderLeftColor: styles.borderLeft.split(" ").pop(),
            }}
          >
            <div className="flex items-start gap-3 w-full">
              <ToastIcon variant={v} />
              <div className="flex-1 min-w-0">
                {title && (
                  <p className="text-[14px] font-semibold leading-tight" style={{ color: "#1a2e1a" }}>
                    {title}
                  </p>
                )}
                {description && (
                  <p className="text-[13px] mt-0.5 leading-snug" style={{ color: "#6b7c6b" }}>
                    {description}
                  </p>
                )}
              </div>
              {action}
            </div>
            {/* Progress bar */}
            <div
              className="absolute bottom-0 left-0 right-0 h-[3px] rounded-b-[12px] overflow-hidden"
            >
              <div
                className="h-full smartgrow-toast-progress"
                style={{
                  backgroundColor: styles.progressColor,
                  animationDuration: `${TOAST_DURATION}ms`,
                }}
              />
            </div>
          </Toast>
        );
      })}
      <ToastViewport />
    </ToastProvider>
  );
}