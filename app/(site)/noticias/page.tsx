import type { Metadata } from "next";

import { Container } from "@/components/Container";
import { NewsCard } from "@/components/NewsCard";
import { PageHeader } from "@/components/PageHeader";
import { getCardPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Noticias",
  description:
    "Noticias, actividades e investigaciones del Observatorio de Género en Ciencia e Ingeniería de la USM.",
};

export default async function NoticiasPage() {
  const posts = await getCardPosts();

  return (
    <>
      <PageHeader
        eyebrow="Actualidad"
        title="Noticias"
        description="Actividades, investigaciones y reflexiones del Observatorio de Género en Ciencia e Ingeniería."
      />
      <Container className="py-16">
        {posts.length === 0 ? (
          <p className="text-muted">Aún no hay noticias publicadas.</p>
        ) : (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, i) => (
              <NewsCard key={post.id} post={post} priority={i < 3} />
            ))}
          </div>
        )}
      </Container>
    </>
  );
}
