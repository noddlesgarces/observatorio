import Link from "next/link";

import { Container } from "@/components/Container";
import { Hero } from "@/components/Hero";
import { NewsCard } from "@/components/NewsCard";
import { SectionHeading } from "@/components/SectionHeading";
import { getHome } from "@/lib/api";
import { getCardPosts } from "@/lib/content";
import { fallbackHome } from "@/lib/fallback";

export default async function HomePage() {
  const [posts, home] = await Promise.all([getCardPosts(), getHome()]);
  const h = { ...fallbackHome, ...clean(home) };
  const featured = posts.slice(0, 4);
  const latest = posts.slice(0, 6);
  const resources =
    home?.resourceCards && home.resourceCards.length > 0
      ? home.resourceCards
      : fallbackHome.resourceCards;

  return (
    <>
      <Hero
        featured={featured}
        content={{
          badge: h.heroBadge,
          title: home?.heroTitle,
          subtitle: h.heroSubtitle,
          ctaPrimary: h.heroCtaPrimary,
          ctaSecondary: h.heroCtaSecondary,
        }}
      />

      {/* Misión */}
      <section className="border-b border-line bg-soft">
        <Container className="grid gap-10 py-16 md:grid-cols-[1fr_1.2fr] md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">
              {h.missionEyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-ink">
              {h.missionTitle}
            </h2>
          </div>
          <div className="text-lg leading-relaxed text-ink/80">
            <p>{h.missionText}</p>
            <Link
              href="/quienes-somos"
              className="mt-5 inline-flex items-center gap-1.5 text-base font-semibold text-brand hover:text-accent"
            >
              {h.missionLinkLabel}
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden>
                <path
                  d="M5 12h14M13 6l6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>
        </Container>
      </section>

      {/* Últimas noticias */}
      <section className="py-20">
        <Container>
          <SectionHeading
            eyebrow="Actualidad"
            title="Últimas noticias"
            description="Actividades, investigaciones y reflexiones recientes del Observatorio."
            link={{ href: "/noticias", label: "Ver todas" }}
          />
          <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {latest.map((post, i) => (
              <NewsCard key={post.id} post={post} priority={i < 3} />
            ))}
          </div>
        </Container>
      </section>

      {/* Recursos */}
      <section className="bg-soft py-20">
        <Container>
          <SectionHeading eyebrow="Recursos" title="Explora nuestro trabajo" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {resources.map((r) => (
              <Link
                key={r.href}
                href={r.href ?? "#"}
                className="group flex flex-col rounded-2xl border border-line bg-paper p-6 transition-all hover:-translate-y-1 hover:border-brand/30 hover:shadow-lg hover:shadow-brand/10"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-gradient text-white">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden>
                    <path
                      d="M5 4h9l5 5v11a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M14 4v5h5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-ink group-hover:text-brand">
                  {r.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {r.description}
                </p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA Contacto */}
      <section className="py-20">
        <Container>
          <div className="relative overflow-hidden rounded-3xl bg-brand-gradient px-8 py-14 text-center text-white sm:px-16">
            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
            <h2 className="relative font-display text-3xl font-bold sm:text-4xl">
              {h.contactTitle}
            </h2>
            <p className="relative mx-auto mt-3 max-w-xl text-white/80">
              {h.contactText}
            </p>
            <Link
              href="/contacto"
              className="relative mt-7 inline-flex rounded-full bg-white px-7 py-3 text-sm font-semibold text-brand transition-transform hover:scale-[1.03]"
            >
              {h.contactButton}
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}

// Quita claves undefined para que el spread no pise los valores por defecto.
function clean<T extends object>(obj: T | null | undefined): Partial<T> {
  if (!obj) return {};
  return Object.fromEntries(
    Object.entries(obj).filter(([, v]) => v !== undefined && v !== null),
  ) as Partial<T>;
}
