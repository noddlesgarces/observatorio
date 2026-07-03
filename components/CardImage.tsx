import Image from "next/image";

// Imagen para tarjetas. Si no hay URL, muestra un marcador con el gradiente.
export function CardImage({
  src,
  alt,
  className = "",
  sizes = "(max-width: 768px) 100vw, 400px",
  priority = false,
}: {
  src?: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  if (!src) {
    return (
      <div
        className={`flex items-center justify-center bg-brand-gradient ${className}`}
        aria-hidden
      >
        <span className="font-display text-3xl font-bold text-white/40">OG</span>
      </div>
    );
  }
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={`object-cover ${className}`}
    />
  );
}
