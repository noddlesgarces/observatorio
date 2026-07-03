import "server-only";

import { urlForImage } from "@/sanity/image";

import type { PortableTextBlock } from "next-sanity";

import {
  getLatestPosts,
  getPost,
  getPosts,
  getResource,
  getResources,
  getTeam,
  getTeamMember,
} from "./api";
import {
  fallbackPosts,
  fallbackResources,
  fallbackTeam,
  type CardPost,
} from "./fallback";
import { basePathForType } from "./sections";
import type {
  Post,
  ResourceItem,
  ResourceType,
  TeamLinks,
  TeamMember,
} from "./types";

// Ruta de la página de detalle de una persona del equipo.
export function teamMemberHref(slug: string): string {
  return `/quienes-somos/${slug}`;
}

function postImage(p: Post): string {
  if (p.coverImage?.asset?._ref) {
    return urlForImage(p.coverImage).width(1000).height(750).url();
  }
  return "";
}

export function postToCard(p: Post): CardPost {
  return {
    id: p._id,
    title: p.title,
    slug: p.slug,
    date: p.publishedAt,
    category: p.category ?? "noticia",
    excerpt: p.excerpt ?? "",
    imageUrl: postImage(p),
  };
}

// Devuelve tarjetas de noticias desde Sanity; si está vacío, usa el respaldo.
export async function getCardPosts(limit?: number): Promise<CardPost[]> {
  const posts = limit ? await getLatestPosts(limit) : await getPosts();
  if (posts.length > 0) return posts.map(postToCard);
  return limit ? fallbackPosts.slice(0, limit) : fallbackPosts;
}

export type TeamCardData = {
  id: string;
  name: string;
  role?: string;
  imageUrl?: string;
  href?: string;
};

export async function getTeamCards(): Promise<TeamCardData[]> {
  const team = await getTeam();
  if (team.length > 0) {
    return team.map((m: TeamMember) => ({
      id: m._id,
      name: m.name,
      role: m.role,
      imageUrl: m.photo?.asset?._ref
        ? urlForImage(m.photo).width(480).height(480).url()
        : undefined,
      href: m.slug ? teamMemberHref(m.slug) : undefined,
    }));
  }
  return fallbackTeam.map((m, i) => ({
    id: `t${i}`,
    name: m.name,
    role: m.role,
    href: teamMemberHref(m.slug),
  }));
}

// Forma normalizada de una persona para su página de detalle, unificando
// los datos de Sanity (bio en Portable Text) y el respaldo (bio en párrafos).
export type TeamDetailData = {
  name: string;
  role?: string;
  imageUrl?: string;
  degrees?: string[];
  researchAreas?: string;
  links?: TeamLinks;
  bioBlocks?: PortableTextBlock[];
  bioParagraphs?: string[];
};

export async function getTeamMemberForDetail(
  slug: string,
): Promise<TeamDetailData | null> {
  const m = await getTeamMember(slug);
  if (m) {
    return {
      name: m.name,
      role: m.role,
      imageUrl: m.photo?.asset?._ref
        ? urlForImage(m.photo).width(640).height(640).url()
        : undefined,
      degrees: m.degrees,
      researchAreas: m.researchAreas,
      links: m.links,
      bioBlocks: m.bio,
    };
  }
  const fb = fallbackTeam.find((t) => t.slug === slug);
  if (!fb) return null;
  return {
    name: fb.name,
    role: fb.role,
    imageUrl: fb.photoUrl,
    degrees: fb.degrees,
    researchAreas: fb.researchAreas,
    links: fb.links,
    bioParagraphs: fb.bio,
  };
}

export function getTeamMemberSlugs(): string[] {
  return fallbackTeam.map((m) => m.slug);
}

// Para el detalle de noticia: intenta Sanity y, si no hay, usa el respaldo.
export async function getPostForDetail(slug: string) {
  const post = await getPost(slug);
  if (post) return { post, fallback: null };
  const fb = fallbackPosts.find((p) => p.slug === slug) ?? null;
  return { post: null, fallback: fb };
}

// ---- Recursos (Vínculos, Archivos, Investigaciones, Publicaciones, Datos) ----

export type ResourceCardData = {
  id: string;
  title: string;
  slug?: string;
  type: ResourceType;
  description?: string;
  date?: string;
  imageUrl?: string;
  href: string; // interno /seccion/slug o enlace externo
  isExternal: boolean;
};

function resourceImage(r: ResourceItem): string | undefined {
  if (r.coverImage?.asset?._ref) {
    return urlForImage(r.coverImage).width(800).height(600).url();
  }
  return undefined;
}

function resourceToCard(r: ResourceItem): ResourceCardData {
  const external = r.url;
  const slug = r.slug;
  const href = external ?? (slug ? `${basePathForType(r.type)}/${slug}` : "#");
  return {
    id: r._id,
    title: r.title,
    slug,
    type: r.type,
    description: r.description,
    date: r.date,
    imageUrl: resourceImage(r),
    href,
    isExternal: Boolean(external),
  };
}

// Tarjetas de una sección: desde Sanity y, si está vacío, desde el respaldo.
export async function getResourceCards(
  type: ResourceType,
): Promise<ResourceCardData[]> {
  const items = await getResources(type);
  if (items.length > 0) return items.map(resourceToCard);
  return fallbackResources
    .filter((r) => r.type === type)
    .map((r) => {
      const href = r.externalUrl ?? `${basePathForType(type)}/${r.slug}`;
      return {
        id: `res-${r.slug}`,
        title: r.title,
        slug: r.slug,
        type,
        description: r.description,
        date: r.date,
        imageUrl: r.imageUrl,
        href,
        isExternal: Boolean(r.externalUrl),
      };
    });
}

// Detalle de un recurso: intenta Sanity y, si no hay, usa el respaldo.
export async function getResourceForDetail(slug: string) {
  const resource = await getResource(slug);
  if (resource) return { resource, fallback: null };
  const fb = fallbackResources.find((r) => r.slug === slug) ?? null;
  return { resource: null, fallback: fb };
}
