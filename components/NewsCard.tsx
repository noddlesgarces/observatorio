import Link from "next/link";

import { CardImage } from "./CardImage";
import type { CardPost } from "@/lib/fallback";
import { categoryLabels, formatDate } from "@/lib/format";

export function NewsCard({
  post,
  priority = false,
}: {
  post: CardPost;
  priority?: boolean;
}) {
  const href = `/noticias/${post.slug}`;
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-paper shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand/10">
      <Link href={href} className="relative block aspect-[16/10] overflow-hidden">
        <CardImage
          src={post.imageUrl}
          alt={post.title}
          priority={priority}
          className="transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-paper/90 px-3 py-1 text-xs font-semibold text-brand backdrop-blur">
          {categoryLabels[post.category] ?? "Noticia"}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <time className="text-xs font-medium uppercase tracking-wide text-muted">
          {formatDate(post.date)}
        </time>
        <h3 className="mt-2 font-display text-lg font-bold leading-snug text-ink">
          <Link href={href} className="hover:text-brand">
            {post.title}
          </Link>
        </h3>
        {post.excerpt && (
          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">
            {post.excerpt}
          </p>
        )}
        <Link
          href={href}
          className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent"
        >
          Leer más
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
    </article>
  );
}
