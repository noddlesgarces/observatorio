"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { CardImage } from "./CardImage";
import { Container } from "./Container";
import type { CardPost } from "@/lib/fallback";
import { formatDate } from "@/lib/format";

export type HeroContent = {
  badge?: string;
  title?: string;
  subtitle?: string;
  ctaPrimary?: string;
  ctaSecondary?: string;
};

export function Hero({
  featured,
  content,
}: {
  featured: CardPost[];
  content?: HeroContent;
}) {
  const slides = featured.slice(0, 4);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;
    const id = setInterval(
      () => setIndex((i) => (i + 1) % slides.length),
      6000,
    );
    return () => clearInterval(id);
  }, [slides.length]);

  const current = slides[index];

  return (
    <section className="relative overflow-hidden bg-brand-dark text-white">
      {/* Adornos de fondo */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-accent/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-brand-light/40 blur-3xl" />

      <Container className="relative grid items-center gap-12 py-20 lg:grid-cols-2 lg:py-28">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-white/90 ring-1 ring-white/15">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-light" />
            {content?.badge ?? "Universidad Técnica Federico Santa María"}
          </span>
          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            {content?.title ? (
              content.title
            ) : (
              <>
                Género en la{" "}
                <span className="text-gradient">ciencia</span> y la{" "}
                <span className="text-gradient">ingeniería</span>
              </>
            )}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">
            {content?.subtitle ??
              "Un espacio interdisciplinario de reflexión y acción sobre las relaciones de género en la sociedad, observadas a través de la participación en la ciencia y la ingeniería."}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/quienes-somos"
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand transition-transform hover:scale-[1.03]"
            >
              {content?.ctaPrimary ?? "Conócenos"}
            </Link>
            <Link
              href="/noticias"
              className="rounded-full bg-white/10 px-6 py-3 text-sm font-semibold text-white ring-1 ring-white/20 transition-colors hover:bg-white/20"
            >
              {content?.ctaSecondary ?? "Ver noticias"}
            </Link>
          </div>
        </div>

        {/* Tarjeta destacada rotatoria */}
        {current && (
          <div className="relative">
            <Link
              href={`/noticias/${current.slug}`}
              className="group block overflow-hidden rounded-3xl bg-white/5 ring-1 ring-white/15 backdrop-blur"
            >
              <div className="relative aspect-[16/11] overflow-hidden">
                <CardImage
                  src={current.imageUrl}
                  alt={current.title}
                  priority
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-brand-dark/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <span className="text-xs font-semibold uppercase tracking-widest text-accent-light">
                    Última noticia · {formatDate(current.date)}
                  </span>
                  <h2 className="mt-2 font-display text-xl font-bold leading-snug text-white">
                    {current.title}
                  </h2>
                </div>
              </div>
            </Link>

            {slides.length > 1 && (
              <div className="mt-4 flex justify-center gap-2">
                {slides.map((s, i) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`Ir a la noticia ${i + 1}`}
                    className={`h-2 rounded-full transition-all ${
                      i === index ? "w-8 bg-accent-light" : "w-2 bg-white/30"
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </Container>
    </section>
  );
}
