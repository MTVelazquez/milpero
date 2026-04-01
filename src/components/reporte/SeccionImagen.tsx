import { useState } from "react";
import { ImageOff } from "lucide-react";

interface GalleryItem {
  url: string;
  label?: string;
}

interface Props {
  contenido: {
    url?: string;
    caption?: string;
    alt?: string;
    imagenes?: GalleryItem[];
  };
  progress?: number;
}

function ImageWithSkeleton({ src, alt, className, style }: {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div
        className="flex flex-col items-center justify-center gap-2"
        style={{ ...style, background: "rgba(0,0,0,0.03)" }}
      >
        <ImageOff className="h-8 w-8" style={{ color: "var(--sg-on-surface-variant)", opacity: 0.4 }} />
        <p className="text-[11px]" style={{ color: "var(--sg-on-surface-variant)", opacity: 0.5 }}>
          Imagen no disponible
        </p>
      </div>
    );
  }

  return (
    <div className="relative">
      {!loaded && (
        <div
          className="absolute inset-0 animate-pulse rounded"
          style={{ background: "rgba(0,0,0,0.06)" }}
        />
      )}
      <img
        src={src}
        alt={alt}
        className={className}
        style={{
          ...style,
          opacity: loaded ? 1 : 0,
          transition: "opacity 0.3s ease, transform 0.3s ease",
        }}
        onLoad={() => setLoaded(true)}
        onError={() => setError(true)}
      />
    </div>
  );
}

export function SeccionImagen({ contenido, progress = 1 }: Props) {
  const { url, caption, alt, imagenes } = contenido;

  // Gallery mode
  if (imagenes && imagenes.length > 0) {
    return (
      <div>
        {/* Section label */}
        <div className="mb-2" style={{ fontFamily: "var(--sg-font-sans)" }}>
          <p
            className="text-[11px] font-semibold tracking-[0.2em] uppercase"
            style={{ color: "var(--sg-secondary)" }}
          >
            Multiespectral
          </p>
        </div>

        {/* Title */}
        <div className="mb-5">
          <h2
            className="text-3xl md:text-4xl font-bold tracking-tight"
            style={{ color: "var(--sg-primary)", fontFamily: "var(--sg-font-serif)" }}
          >
            Analisis multiespectral
          </h2>
          <p
            className="text-sm mt-1"
            style={{ color: "var(--sg-on-surface-variant)", fontFamily: "var(--sg-font-sans)" }}
          >
            6 indices vegetativos calculados desde Sentinel-2
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {imagenes.map((img, i) => (
            <figure
              key={i}
              className="glass-panel overflow-hidden group"
            >
              <div className="relative overflow-hidden">
                <ImageWithSkeleton
                  src={img.url}
                  alt={img.label || ""}
                  className="w-full object-cover group-hover:scale-105"
                  style={{
                    maxHeight: 280,
                    imageRendering: "pixelated",
                    transition: "transform 0.3s ease",
                  }}
                />
                {/* Gradient fade overlay at bottom */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-12 pointer-events-none"
                  style={{
                    background: "linear-gradient(transparent, rgba(255,255,255,0.6))",
                  }}
                />
              </div>
              {img.label && (
                <div className="px-3 py-2">
                  <p
                    className="text-xs font-semibold text-center"
                    style={{ color: "var(--sg-on-surface)", fontFamily: "var(--sg-font-sans)" }}
                  >
                    {img.label}
                  </p>
                </div>
              )}
            </figure>
          ))}
        </div>

        {caption && (
          <p
            className="text-sm text-center italic mt-4"
            style={{ color: "var(--sg-on-surface-variant)", fontFamily: "var(--sg-font-sans)" }}
          >
            {caption}
          </p>
        )}
      </div>
    );
  }

  // Single image mode
  if (!url) {
    return (
      <div className="glass-panel p-8 flex flex-col items-center justify-center gap-3 text-center">
        <ImageOff className="h-10 w-10" style={{ color: "var(--sg-on-surface-variant)", opacity: 0.3 }} />
        <p className="text-sm" style={{ color: "var(--sg-on-surface-variant)" }}>Sin imagen disponible.</p>
      </div>
    );
  }

  return (
    <figure>
      <div className="glass-panel overflow-hidden group">
        <div className="relative overflow-hidden">
          <ImageWithSkeleton
            src={url}
            alt={alt || caption || ""}
            className="w-full object-cover group-hover:scale-105"
            style={{
              maxHeight: 500,
              imageRendering: "pixelated",
              transition: "transform 0.3s ease",
            }}
          />
          <div
            className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none"
            style={{
              background: "linear-gradient(transparent, rgba(255,255,255,0.5))",
            }}
          />
        </div>
      </div>
      {caption && (
        <figcaption
          className="text-sm text-center italic mt-3"
          style={{ color: "var(--sg-on-surface-variant)", fontFamily: "var(--sg-font-sans)" }}
        >
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
