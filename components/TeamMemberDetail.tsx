import Image from "next/image";
import Link from "next/link";

import { Container } from "./Container";
import { Paragraphs, PortableTextRenderer } from "./PortableTextRenderer";
import type { TeamDetailData } from "@/lib/content";
import type { TeamLinks } from "@/lib/types";

const LINK_LABELS: { key: keyof TeamLinks; label: string }[] = [
  { key: "website", label: "Sitio web" },
  { key: "scholar", label: "Google Scholar" },
  { key: "linkedin", label: "LinkedIn" },
  { key: "orcid", label: "ORCID" },
];

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase();
}

export function TeamMemberDetail({ member }: { member: TeamDetailData }) {
  const links = member.links
    ? LINK_LABELS.filter((l) => member.links?.[l.key])
    : [];

  return (
    <article className="pb-20">
      <Container className="pt-10">
        <Link
          href="/quienes-somos"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-brand"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden>
            <path
              d="M19 12H5M11 6l-6 6 6 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Volver al equipo
        </Link>
      </Container>

      <Container className="mt-8 grid gap-10 lg:grid-cols-[280px_1fr]">
        {/* Columna lateral: foto, líneas de investigación, enlaces */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="relative mx-auto h-48 w-48 overflow-hidden rounded-full ring-4 ring-soft lg:mx-0">
            {member.imageUrl ? (
              <Image
                src={member.imageUrl}
                alt={member.name}
                fill
                sizes="192px"
                priority
                className="object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-brand-gradient">
                <span className="font-display text-5xl font-bold text-white">
                  {initials(member.name)}
                </span>
              </div>
            )}
          </div>

          {member.researchAreas && (
            <div className="mt-8">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-accent">
                Líneas de investigación
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/75">
                {member.researchAreas}
              </p>
            </div>
          )}

          {links.length > 0 && (
            <div className="mt-6">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-accent">
                Enlaces
              </h2>
              <ul className="mt-2 flex flex-wrap gap-2">
                {links.map((l) => (
                  <li key={l.key}>
                    <a
                      href={member.links![l.key]}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-line px-3 py-1.5 text-xs font-medium text-brand transition-colors hover:border-brand hover:bg-brand/5"
                    >
                      {l.label}
                      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" aria-hidden>
                        <path
                          d="M7 17 17 7M9 7h8v8"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>

        {/* Columna principal: nombre, rol, títulos, biografía */}
        <div className="max-w-2xl">
          <h1 className="font-display text-3xl font-extrabold leading-tight text-ink sm:text-4xl">
            {member.name}
          </h1>
          {member.role && (
            <p className="mt-3 text-lg leading-relaxed text-brand">
              {member.role}
            </p>
          )}

          {member.degrees && member.degrees.length > 0 && (
            <ul className="mt-6 space-y-2 border-l-2 border-line pl-5">
              {member.degrees.map((d, i) => (
                <li key={i} className="text-sm leading-relaxed text-muted">
                  {d}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-8">
            {member.bioBlocks && member.bioBlocks.length > 0 ? (
              <PortableTextRenderer value={member.bioBlocks} />
            ) : member.bioParagraphs && member.bioParagraphs.length > 0 ? (
              <Paragraphs items={member.bioParagraphs} />
            ) : null}
          </div>
        </div>
      </Container>
    </article>
  );
}
