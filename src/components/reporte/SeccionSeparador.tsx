interface Props {
  contenido: {
    estilo?: "linea" | "espacio" | "onda";
  };
  progress?: number;
}

export function SeccionSeparador({ contenido, progress = 1 }: Props) {
  const estilo = contenido.estilo ?? "linea";

  if (estilo === "espacio") {
    return <div className="h-12" />;
  }

  if (estilo === "onda") {
    return (
      <div className="py-6 flex justify-center">
        <svg width="120" height="20" viewBox="0 0 120 20" fill="none">
          <path
            d="M0 10 C20 0, 40 20, 60 10 S100 0, 120 10"
            stroke="#a6d96a"
            strokeWidth="2"
            fill="none"
          />
        </svg>
      </div>
    );
  }

  // linea (default)
  return (
    <div className="py-6 flex justify-center">
      <div className="w-24 h-0.5 rounded-full bg-[#a6d96a]" />
    </div>
  );
}
