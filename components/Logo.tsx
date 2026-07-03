import Link from "next/link";

// Monograma "OG" + texto. Usa el gradiente de marca.
export function Logo({
  variant = "dark",
  title = "Observatorio de Género",
}: {
  variant?: "dark" | "light";
  title?: string;
}) {
  const textColor = variant === "light" ? "text-white" : "text-ink";
  const subColor = variant === "light" ? "text-white/70" : "text-muted";

  return (
    <Link href="/" className="group flex items-center gap-3" aria-label="Inicio">
      <span className="relative inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-md shadow-brand/20 transition-transform group-hover:scale-105">
        <svg
          viewBox="0 0 24 24"
          className="h-6 w-6"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="9" cy="11" r="5.2" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M9 16.2v5M6.4 18.6h5.2"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M15.4 5.4l3.6-2.1M19 3.3l-1 .2.2 1"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-tight">
        <span className={`font-display text-[15px] font-bold ${textColor}`}>
          {title}
        </span>
        <span className={`text-[11px] font-medium tracking-wide ${subColor}`}>
          Ciencia e Ingeniería · USM
        </span>
      </span>
    </Link>
  );
}
