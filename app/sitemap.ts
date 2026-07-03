import type { MetadataRoute } from "next";

import { getPostSlugs, getResourceSlugs, getTeamSlugs } from "@/lib/api";
import { fallbackPosts, fallbackResources, fallbackTeam } from "@/lib/fallback";
import { basePathForType } from "@/lib/sections";
import type { ResourceType } from "@/lib/types";

const SITE_URL = "https://observatoriodegenero.usm.cl";

const RESOURCE_TYPES: ResourceType[] = [
  "vinculo",
  "archivo",
  "investigacion",
  "publicacion",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPaths = [
    "",
    "/quienes-somos",
    "/noticias",
    "/vinculos",
    "/archivos",
    "/investigaciones",
    "/publicaciones",
    "/datos",
    "/contacto",
  ];

  const sanitySlugs = await getPostSlugs();
  const slugs = new Set<string>([
    ...fallbackPosts.map((p) => p.slug),
    ...sanitySlugs,
  ]);

  // Rutas de detalle de personas del equipo (/quienes-somos/slug).
  const sanityTeamSlugs = await getTeamSlugs();
  const teamSlugs = new Set<string>([
    ...fallbackTeam.map((m) => m.slug),
    ...sanityTeamSlugs,
  ]);

  // Rutas de detalle de recursos (por tipo → /seccion/slug).
  const resourceEntries = await Promise.all(
    RESOURCE_TYPES.map(async (type) => {
      const base = basePathForType(type);
      const sanity = await getResourceSlugs(type);
      const all = new Set<string>([
        ...fallbackResources.filter((r) => r.type === type).map((r) => r.slug),
        ...sanity,
      ]);
      return Array.from(all).map((slug) => `${base}/${slug}`);
    }),
  );

  return [
    ...staticPaths.map((path) => ({
      url: `${SITE_URL}${path}`,
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.7,
    })),
    ...Array.from(slugs).map((slug) => ({
      url: `${SITE_URL}/noticias/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...resourceEntries.flat().map((path) => ({
      url: `${SITE_URL}${path}`,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
    ...Array.from(teamSlugs).map((slug) => ({
      url: `${SITE_URL}/quienes-somos/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}
