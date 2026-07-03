import Link from "next/link";

import { CardImage } from "./CardImage";
import { Container } from "./Container";
import { PageHeader } from "./PageHeader";
import { getResourceCards } from "@/lib/content";
import { formatDate } from "@/lib/format";
import type { ResourceType } from "@/lib/types";

export async function ResourceListPage({
  type,
  eyebrow,
  title,
  description,
  emptyMessage,
}: {
  type: ResourceType;
  eyebrow: string;
  title: string;
  description: string;
  emptyMessage: string;
}) {
  const items = await getResourceCards(type);

  return (
    <>
      <PageHeader eyebrow={eyebrow} title={title} description={description} />
      <Container className="py-16">
        {items.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-line bg-soft p-10 text-center">
            <p className="text-muted">{emptyMessage}</p>
          </div>
        ) : (
          <ul className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => {
              const external = item.isExternal
                ? {
                    target: "_blank",
                    rel: "noopener noreferrer",
                  }
                : {};
              return (
                <li key={item.id}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-paper shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand/10">
                    <Link
                      href={item.href}
                      {...external}
                      className="relative block aspect-[16/10] overflow-hidden"
                    >
                      <CardImage
                        src={item.imageUrl}
                        alt={item.title}
                        className="transition-transform duration-500 group-hover:scale-105"
                      />
                    </Link>
                    <div className="flex flex-1 flex-col p-5">
                      {item.date && (
                        <time className="text-xs font-medium uppercase tracking-wide text-muted">
                          {formatDate(item.date)}
                        </time>
                      )}
                      <h3 className="mt-1 font-display text-lg font-bold leading-snug text-ink">
                        <Link
                          href={item.href}
                          {...external}
                          className="hover:text-brand"
                        >
                          {item.title}
                        </Link>
                      </h3>
                      {item.description && (
                        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">
                          {item.description}
                        </p>
                      )}
                      <Link
                        href={item.href}
                        {...external}
                        className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent"
                      >
                        {item.isExternal ? "Abrir enlace" : "Ver más"}
                        <svg
                          viewBox="0 0 24 24"
                          className="h-4 w-4"
                          fill="none"
                          aria-hidden
                        >
                          <path
                            d={
                              item.isExternal
                                ? "M7 17 17 7M9 7h8v8"
                                : "M5 12h14M13 6l6 6-6 6"
                            }
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </Link>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        )}
      </Container>
    </>
  );
}
