import Image from "next/image";
import Link from "next/link";

import { Container } from "./Container";
import { Paragraphs, PortableTextRenderer } from "./PortableTextRenderer";
import type { FallbackResource } from "@/lib/fallback";
import { formatDate } from "@/lib/format";
import { sections } from "@/lib/sections";
import type { ResourceItem } from "@/lib/types";
import { urlForImage } from "@/sanity/image";

// Página de detalle compartida por todas las secciones de recursos.
// Recibe el recurso de Sanity o el de respaldo (uno de los dos).
export function ResourceDetail({
  resource,
  fallback,
}: {
  resource: ResourceItem | null;
  fallback: FallbackResource | null;
}) {
  const type = resource?.type ?? fallback!.type;
  const section = sections[type];
  const title = resource?.title ?? fallback!.title;
  const date = resource?.date ?? fallback?.date;
  const description = resource?.description ?? fallback?.description;
  const externalUrl = resource?.url ?? fallback?.externalUrl;
  const coverUrl = resource?.coverImage?.asset?._ref
    ? urlForImage(resource.coverImage).width(1600).height(1000).url()
    : fallback?.imageUrl;
  const coverAlt = resource?.coverImage?.alt ?? title;

  return (
    <article className="pb-20">
      <Container className="pt-10">
        <Link
          href={section.basePath}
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
          Volver a {section.title}
        </Link>
      </Container>

      <Container className="mt-6 max-w-3xl">
        <div className="flex items-center gap-3 text-sm">
          <span className="rounded-full bg-brand/10 px-3 py-1 font-semibold text-brand">
            {section.title}
          </span>
          {date && <time className="text-muted">{formatDate(date)}</time>}
        </div>
        <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight text-ink sm:text-4xl">
          {title}
        </h1>
      </Container>

      {coverUrl && (
        <Container className="mt-8 max-w-4xl">
          <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-soft">
            <Image
              src={coverUrl}
              alt={coverAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 896px"
              priority
              className="object-contain"
            />
          </div>
        </Container>
      )}

      <Container className="mt-10 max-w-3xl">
        {description && (
          <p className="mb-6 text-xl leading-relaxed text-ink/80">
            {description}
          </p>
        )}

        {resource?.body && resource.body.length > 0 ? (
          <PortableTextRenderer value={resource.body} />
        ) : fallback?.body && fallback.body.length > 0 ? (
          <Paragraphs items={fallback.body} />
        ) : null}

        {externalUrl && (
          <a
            href={externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-gradient px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.03]"
          >
            Visitar enlace
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden>
              <path
                d="M7 17 17 7M9 7h8v8"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        )}
      </Container>
    </article>
  );
}
