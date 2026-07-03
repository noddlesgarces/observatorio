import Link from "next/link";

import { Container } from "./Container";
import { Logo } from "./Logo";
import { CONTACT_EMAIL, mainNav, resourceNav } from "@/lib/nav";
import type { SiteSettings } from "@/lib/types";

const DEFAULT_DESCRIPTION =
  "Espacio interdisciplinario de reflexión y acción sobre las relaciones de género en la sociedad, observadas a través de la participación en la ciencia y la ingeniería.";

export function Footer({ settings }: { settings?: SiteSettings | null }) {
  const year = 2026;
  const email = settings?.email || CONTACT_EMAIL;
  const description = settings?.mission || DEFAULT_DESCRIPTION;
  const socials = settings?.socials?.filter((s) => s.url) ?? [];

  return (
    <footer className="mt-24 bg-brand-dark text-white">
      <Container className="grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="max-w-sm">
          <Logo variant="light" title={settings?.shortTitle} />
          <p className="mt-5 text-sm leading-relaxed text-white/70">
            {description}
          </p>
          <a
            href={`mailto:${email}`}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white/20"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden>
              <rect
                x="3"
                y="5"
                width="18"
                height="14"
                rx="2"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <path
                d="m4 7 8 6 8-6"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
            {email}
          </a>
          {socials.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-2">
              {socials.map((s) => (
                <li key={s.url}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-white/90 transition-colors hover:bg-white/20"
                  >
                    {s.platform || "Enlace"}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav aria-label="Navegación">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white/60">
            Navegación
          </h3>
          <ul className="mt-4 space-y-2.5">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-white/80 transition-colors hover:text-accent-light"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Recursos">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white/60">
            Recursos
          </h3>
          <ul className="mt-4 space-y-2.5">
            {resourceNav.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="text-sm text-white/80 transition-colors hover:text-accent-light"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-3 py-6 text-xs text-white/55 sm:flex-row">
          <p>
            © {year} Observatorio de Género en Ciencia e Ingeniería · Universidad
            Técnica Federico Santa María
          </p>
          <Link href="/studio" className="hover:text-white/80">
            Administración
          </Link>
        </Container>
      </div>
    </footer>
  );
}
