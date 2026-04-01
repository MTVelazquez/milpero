import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { DashboardBlock } from "./DashboardBlock";
import type { DashboardBlock as DashboardBlockType } from "./types";

interface Props {
  block: DashboardBlockType;
  children: React.ReactNode;
  onUpdate: (updates: Partial<DashboardBlockType>) => void;
  onRemove: () => void;
  parcelaName?: string | null;
}

export function SortableBlock({ block, children, onUpdate, onRemove, parcelaName }: Props) {
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: block.id,
    transition: {
      duration: 350,
      easing: "cubic-bezier(0.25, 1, 0.5, 1)",
    },
  });

  const style: React.CSSProperties = {
    transform: CSS.Translate.toString(transform),
    transition,
    position: "relative",
    zIndex: isDragging ? 50 : 0,
  };

  return (
    <DashboardBlock
      ref={setNodeRef}
      block={block}
      onUpdate={onUpdate}
      onRemove={onRemove}
      parcelaName={parcelaName}
      dragHandleRef={setActivatorNodeRef}
      dragHandleProps={{ ...attributes, ...listeners }}
      isDragging={isDragging}
      style={style}
    >
      {children}
    </DashboardBlock>
  );
}
