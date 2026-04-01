import { useInView } from "@/hooks/useInView";

// BlockSection — "hero" sections are sticky full-viewport cards;
// "flow" sections use natural height and fade-in on scroll.
interface BlockSectionProps {
  children: React.ReactNode;
  index: number;
  totalSections: number;
  fullBleed?: boolean;
  className?: string;
  id?: string;
  variant?: "hero" | "flow";
}

export default function BlockSection({
  children,
  index,
  totalSections,
  fullBleed,
  className,
  id,
  variant = "flow",
}: BlockSectionProps) {
  const [ref, visible] = useInView<HTMLDivElement>(0.15);

  if (variant === "hero") {
    return (
      <div style={{ minHeight: "100dvh" }} id={id}>
        <div
          className={`block-section-inner ${className ?? ""}`}
          style={{
            position: "sticky",
            top: 0,
            height: "100dvh",
            overflow: "clip",
            zIndex: totalSections - index,
          }}
        >
          {fullBleed ? (
            children
          ) : (
            <div className="mx-auto w-full max-w-6xl px-4 h-full flex flex-col justify-center">
              {children}
            </div>
          )}
        </div>
      </div>
    );
  }

  // flow variant — natural height, fade-in-up on scroll
  return (
    <div
      ref={ref}
      id={id}
      className={`block-section-flow ${className ?? ""}`}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: "opacity 0.6s ease-out, transform 0.6s ease-out",
      }}
    >
      {fullBleed ? (
        children
      ) : (
        <div className="mx-auto w-full max-w-6xl px-4">
          {children}
        </div>
      )}
    </div>
  );
}
