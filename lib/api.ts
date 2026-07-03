import { client } from "@/sanity/client";
import { isSanityConfigured } from "@/sanity/env";

import {
  aboutQuery,
  homeQuery,
  latestPostsQuery,
  postBySlugQuery,
  postSlugsQuery,
  postsQuery,
  resourceBySlugQuery,
  resourceSlugsByTypeQuery,
  resourcesByTypeQuery,
  sectionsSettingsQuery,
  settingsQuery,
  teamMemberBySlugQuery,
  teamQuery,
  teamSlugsQuery,
} from "./queries";
import type {
  AboutPage,
  HomePage,
  Post,
  ResourceItem,
  ResourceType,
  SectionsSettings,
  SiteSettings,
  TeamMember,
} from "./types";

// Revalidación ISR: las ediciones en el Studio se reflejan en ~60s.
const REVALIDATE = 60;

// Envoltura segura: si Sanity no está configurado o la consulta falla,
// devuelve el valor por defecto en lugar de romper la página.
async function safeFetch<T>(
  query: string,
  params: Record<string, unknown>,
  fallback: T,
): Promise<T> {
  if (!isSanityConfigured) return fallback;
  try {
    return await client.fetch<T>(query, params, {
      next: { revalidate: REVALIDATE },
    });
  } catch (error) {
    console.error("[sanity] fetch error:", error);
    return fallback;
  }
}

export function getPosts() {
  return safeFetch<Post[]>(postsQuery, {}, []);
}

export function getLatestPosts(limit = 6) {
  return safeFetch<Post[]>(latestPostsQuery, { limit }, []);
}

export function getPost(slug: string) {
  return safeFetch<Post | null>(postBySlugQuery, { slug }, null);
}

export function getPostSlugs() {
  return safeFetch<string[]>(postSlugsQuery, {}, []);
}

export function getTeam() {
  return safeFetch<TeamMember[]>(teamQuery, {}, []);
}

export function getTeamMember(slug: string) {
  return safeFetch<TeamMember | null>(teamMemberBySlugQuery, { slug }, null);
}

export function getTeamSlugs() {
  return safeFetch<string[]>(teamSlugsQuery, {}, []);
}

export function getAbout() {
  return safeFetch<AboutPage | null>(aboutQuery, {}, null);
}

export function getResources(type: ResourceType) {
  return safeFetch<ResourceItem[]>(resourcesByTypeQuery, { type }, []);
}

export function getResource(slug: string) {
  return safeFetch<ResourceItem | null>(resourceBySlugQuery, { slug }, null);
}

export function getResourceSlugs(type: ResourceType) {
  return safeFetch<string[]>(resourceSlugsByTypeQuery, { type }, []);
}

export function getSettings() {
  return safeFetch<SiteSettings | null>(settingsQuery, {}, null);
}

export function getHome() {
  return safeFetch<HomePage | null>(homeQuery, {}, null);
}

export function getSectionsSettings() {
  return safeFetch<SectionsSettings | null>(sectionsSettingsQuery, {}, null);
}
