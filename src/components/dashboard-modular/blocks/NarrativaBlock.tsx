import { NarrativeFeed } from "@/components/gamificacion/NarrativeFeed";
import { useEventosNarrativos } from "@/hooks/useEventosNarrativos";

export function NarrativaBlock() {
  const { eventos, marcarLeido, marcarTodosLeidos } = useEventosNarrativos();

  return (
    <NarrativeFeed
      eventos={eventos}
      onMarkRead={(id) => marcarLeido.mutate(id)}
      onMarkAllRead={() => marcarTodosLeidos.mutate()}
      maxEvents={8}
    />
  );
}
