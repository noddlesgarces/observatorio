/**
 * Seed de contenido real en Sanity.
 *
 * Uso:
 *   1. Configura .env.local con NEXT_PUBLIC_SANITY_PROJECT_ID,
 *      NEXT_PUBLIC_SANITY_DATASET y SANITY_API_WRITE_TOKEN.
 *   2. npm run seed
 *
 * Crea/actualiza (idempotente por _id): configuración del sitio, página
 * "Quiénes Somos", integrantes del equipo y noticias. Descarga las imágenes
 * de portada desde el sitio original y las sube como assets de Sanity.
 */
import { createClient } from "@sanity/client";

import {
  fallbackAbout,
  fallbackHome,
  fallbackPosts,
  fallbackResources,
  fallbackTeam,
} from "../lib/fallback";

// Carga .env.local (Node 20.12+/22)
try {
  process.loadEnvFile(".env.local");
} catch {
  // si no existe, se usan variables ya presentes en el entorno
}

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const token = process.env.SANITY_API_WRITE_TOKEN;

if (!projectId || projectId === "placeholder") {
  console.error(
    "✖ Falta NEXT_PUBLIC_SANITY_PROJECT_ID. Configura .env.local (ver README).",
  );
  process.exit(1);
}
if (!token) {
  console.error(
    "✖ Falta SANITY_API_WRITE_TOKEN. Crea un token con permisos de escritura en sanity.io.",
  );
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  token,
  apiVersion: "2024-10-01",
  useCdn: false,
});

// Convierte párrafos de texto plano en bloques de Portable Text.
function toBlocks(paragraphs: string[]) {
  return paragraphs.map((text, i) => ({
    _type: "block",
    _key: `b${i}`,
    style: "normal",
    markDefs: [],
    children: [{ _type: "span", _key: `s${i}`, text, marks: [] }],
  }));
}

async function uploadImage(url: string, label: string) {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buffer = Buffer.from(await res.arrayBuffer());
    const filename = url.split("/").pop() || `${label}.jpg`;
    const asset = await client.assets.upload("image", buffer, { filename });
    return asset._id;
  } catch (err) {
    console.warn(`  ⚠ No se pudo subir la imagen (${label}): ${String(err)}`);
    return null;
  }
}

function imageField(assetId: string | null, alt: string) {
  if (!assetId) return undefined;
  return {
    _type: "image",
    asset: { _type: "reference", _ref: assetId },
    alt,
  };
}

async function seed() {
  console.log(`▶ Sembrando en proyecto "${projectId}" / dataset "${dataset}"\n`);

  // 1. Configuración del sitio
  await client.createOrReplace({
    _id: "siteSettings",
    _type: "siteSettings",
    title: "Observatorio de Género en Ciencia e Ingeniería",
    shortTitle: "Observatorio de Género",
    mission: fallbackAbout.mission[0],
    email: "observatorio.genero@usm.cl",
    socials: [
      {
        _key: "instagram",
        platform: "Instagram",
        url: "https://www.instagram.com/observatoriodegenero.usm/",
      },
    ],
  });
  console.log("✓ Configuración del sitio");

  // 2. Página Quiénes Somos
  await client.createOrReplace({
    _id: "aboutPage",
    _type: "aboutPage",
    title: "Quiénes Somos",
    intro: fallbackAbout.intro,
    mission: toBlocks(fallbackAbout.mission),
    vision: toBlocks(fallbackAbout.vision),
    history: toBlocks(fallbackAbout.history),
  });
  console.log("✓ Página Quiénes Somos");

  // 3. Equipo (con fotografía)
  for (let i = 0; i < fallbackTeam.length; i++) {
    const m = fallbackTeam[i];
    const id = `team-${slugify(m.name)}`;
    const photoAsset = m.photoUrl
      ? await uploadImage(m.photoUrl, `foto-${slugify(m.name)}`)
      : null;
    await client.createOrReplace({
      _id: id,
      _type: "teamMember",
      name: m.name,
      slug: { _type: "slug", current: m.slug },
      role: m.role,
      degrees: m.degrees,
      bio: m.bio ? toBlocks(m.bio) : undefined,
      researchAreas: m.researchAreas,
      links: m.links,
      order: i,
      photo: imageField(photoAsset, m.name),
    });
  }
  console.log(`✓ Equipo (${fallbackTeam.length} integrantes)`);

  // 4. Noticias (con imagen)
  for (const p of fallbackPosts) {
    console.log(`· Noticia: ${p.title.slice(0, 50)}…`);
    const assetId = await uploadImage(p.imageUrl, p.slug);
    await client.createOrReplace({
      _id: `post-${p.slug}`,
      _type: "post",
      title: p.title,
      slug: { _type: "slug", current: p.slug },
      publishedAt: new Date(p.date).toISOString(),
      category: p.category,
      excerpt: p.excerpt,
      coverImage: imageField(assetId, p.title),
      body: toBlocks([p.excerpt]),
    });
  }
  console.log(`✓ Noticias (${fallbackPosts.length})`);

  // 5. Recursos (Vínculos, Archivos, Investigaciones, Publicaciones)
  for (const r of fallbackResources) {
    const assetId = r.imageUrl ? await uploadImage(r.imageUrl, r.slug) : null;
    await client.createOrReplace({
      _id: `resource-${r.slug}`,
      _type: "resourceItem",
      title: r.title,
      slug: { _type: "slug", current: r.slug },
      type: r.type,
      description: r.description,
      url: r.externalUrl,
      date: r.date,
      coverImage: imageField(assetId, r.title),
      body: r.body ? toBlocks(r.body) : undefined,
    });
  }
  console.log(`✓ Recursos (${fallbackResources.length})`);

  // 6. Página de inicio (singleton)
  await client.createOrReplace({
    _id: "homePage",
    _type: "homePage",
    heroBadge: fallbackHome.heroBadge,
    heroTitle: fallbackHome.heroTitle,
    heroSubtitle: fallbackHome.heroSubtitle,
    heroCtaPrimary: fallbackHome.heroCtaPrimary,
    heroCtaSecondary: fallbackHome.heroCtaSecondary,
    missionEyebrow: fallbackHome.missionEyebrow,
    missionTitle: fallbackHome.missionTitle,
    missionText: fallbackHome.missionText,
    missionLinkLabel: fallbackHome.missionLinkLabel,
    newsEyebrow: fallbackHome.newsEyebrow,
    newsTitle: fallbackHome.newsTitle,
    newsText: fallbackHome.newsText,
    newsLinkLabel: fallbackHome.newsLinkLabel,
    resourcesEyebrow: fallbackHome.resourcesEyebrow,
    resourcesTitle: fallbackHome.resourcesTitle,
    resourceCards: fallbackHome.resourceCards.map((c, i) => ({
      _key: `card${i}`,
      ...c,
    })),
    contactTitle: fallbackHome.contactTitle,
    contactText: fallbackHome.contactText,
    contactButton: fallbackHome.contactButton,
  });
  console.log("✓ Página de inicio");

  // 7. Secciones (textos + línea de tiempo)
  await client.createOrReplace({
    _id: "sectionsSettings",
    _type: "sectionsSettings",
    archiveTimelineUrl:
      "https://cdn.knightlab.com/libs/timeline3/latest/embed/index.html?source=1_DZaLqTKyHMEYuoMvg6cFSkZ4ntJmuOiiL76aG29OLs&font=Default&lang=es&initial_zoom=2&height=650",
    vinculo: {
      eyebrow: "Red",
      title: "Vínculos",
      intro:
        "Organizaciones, redes y recursos de género en ciencia y tecnología con los que colaboramos y que recomendamos.",
    },
    archivo: {
      eyebrow: "Memoria",
      title: "Archivos",
      intro:
        "Hitos históricos de mujeres en la ciencia y la ingeniería de la USM, para visibilizar lo que ha sido excluido e ignorado de nuestra memoria histórica y cuestionar las relaciones entre saber y poder.",
    },
    investigacion: {
      eyebrow: "Conocimiento",
      title: "Investigaciones",
      intro:
        "Proyectos, estudios y líneas de investigación interdisciplinarias sobre las relaciones de género en la ciencia y la ingeniería.",
    },
    publicacion: {
      eyebrow: "Academia",
      title: "Publicaciones",
      intro:
        "Artículos, informes, discursos y material académico producido por el Observatorio.",
    },
    dato: {
      eyebrow: "Indicadores",
      title: "Datos",
      intro:
        "Indicadores sobre la participación de mujeres y diversidades en STEM.",
    },
  });
  console.log("✓ Secciones (textos)");

  console.log("\n✅ Seed completado.");
}

function slugify(str: string) {
  return str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

seed().catch((err) => {
  console.error("✖ Error en el seed:", err);
  process.exit(1);
});
