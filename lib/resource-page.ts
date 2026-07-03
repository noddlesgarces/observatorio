import "server-only";

import type { Metadata } from "next";

import { getResourceSlugs } from "./api";
import { getResourceForDetail } from "./content";
import { fallbackResources } from "./fallback";
import type { ResourceType } from "./types";

// Helpers compartidos por las rutas de detalle de cada sección de recursos,
// para no repetir generateStaticParams / generateMetadata / carga en cada una.

export async function resourceStaticParams(type: ResourceType) {
  const sanitySlugs = await getResourceSlugs(type);
  const slugs = new Set<string>([
    ...fallbackResources.filter((r) => r.type === type).map((r) => r.slug),
    ...sanitySlugs,
  ]);
  return Array.from(slugs).map((slug) => ({ slug }));
}

// Carga un recurso validando que pertenezca a la sección esperada.
export async function loadResource(slug: string, type: ResourceType) {
  const { resource, fallback } = await getResourceForDetail(slug);
  const found = resource ?? fallback;
  if (!found || found.type !== type) {
    return { resource: null, fallback: null };
  }
  return { resource, fallback };
}

export async function resourceMetadata(
  slug: string,
  type: ResourceType,
): Promise<Metadata> {
  const { resource, fallback } = await loadResource(slug, type);
  const title = resource?.title ?? fallback?.title;
  const description = resource?.description ?? fallback?.description;
  if (!title) return { title: "No encontrado" };
  return { title, description };
}
