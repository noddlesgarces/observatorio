import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Container } from "@/components/Container";
import { PortableTextRenderer } from "@/components/PortableTextRenderer";
import { getPostSlugs } from "@/lib/api";
import { getPostForDetail } from "@/lib/content";
import { fallbackPosts } from "@/lib/fallback";
import { categoryLabels, formatDate } from "@/lib/format";
import { urlForImage } from "@/sanity/image";

export async function generateStaticParams() {
  const sanitySlugs = await getPostSlugs();
  const slugs = new Set<string>([
    ...fallbackPosts.map((p) => p.slug),
    ...sanitySlugs,
  ]);
  return Array.from(slugs).map((slug) => ({ slug }));
}

type NoticiaProps = { params: Promise<{ slug: string }> };

export async function generateMetadata(
  props: NoticiaProps,
): Promise<Metadata> {
  const { slug } = await props.params;
  const { post, fallback } = await getPostForDetail(slug);
  const title = post?.title ?? fallback?.title;
  const description = post?.excerpt ?? fallback?.excerpt;
  if (!title) return { title: "Noticia no encontrada" };
  return { title, description };
}

export default async function NoticiaPage(props: NoticiaProps) {
  const { slug } = await props.params;
  const { post, fallback } = await getPostForDetail(slug);

  if (!post && !fallback) notFound();

  const title = post?.title ?? fallback!.title;
  const date = post?.publishedAt ?? fallback!.date;
  const category = post?.category ?? fallback!.category ?? "noticia";
  const excerpt = post?.excerpt ?? fallback?.excerpt;
  const coverUrl = post?.coverImage?.asset?._ref
    ? urlForImage(post.coverImage).width(1600).height(900).url()
    : fallback?.imageUrl;
  const coverAlt = post?.coverImage?.alt ?? title;

  return (
    <article className="pb-20">
      <Container className="pt-10">
        <Link
          href="/noticias"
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
          Volver a noticias
        </Link>
      </Container>

      <Container className="mt-6 max-w-3xl">
        <div className="flex items-center gap-3 text-sm">
          <span className="rounded-full bg-brand/10 px-3 py-1 font-semibold text-brand">
            {categoryLabels[category] ?? "Noticia"}
          </span>
          <time className="text-muted">{formatDate(date)}</time>
        </div>
        <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight text-ink sm:text-4xl">
          {title}
        </h1>
      </Container>

      {coverUrl && (
        <Container className="mt-8 max-w-4xl">
          <div className="relative aspect-[16/9] overflow-hidden rounded-3xl">
            <Image
              src={coverUrl}
              alt={coverAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 896px"
              priority
              className="object-cover"
            />
          </div>
        </Container>
      )}

      <Container className="mt-10 max-w-3xl">
        {excerpt && (
          <p className="mb-6 text-xl leading-relaxed text-ink/80">{excerpt}</p>
        )}
        {post?.body && post.body.length > 0 ? (
          <PortableTextRenderer value={post.body} />
        ) : (
          !post && (
            <p className="text-muted">
              Esta noticia se muestra con su resumen. El contenido completo se
              cargará al gestionar el sitio desde el panel de administración.
            </p>
          )
        )}
      </Container>
    </article>
  );
}
