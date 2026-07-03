import { defineArrayMember, defineField, defineType } from "sanity";

export const homePage = defineType({
  name: "homePage",
  title: "Página: Inicio",
  type: "document",
  groups: [
    { name: "hero", title: "Portada (Hero)" },
    { name: "mission", title: "Bloque misión" },
    { name: "news", title: "Sección noticias" },
    { name: "resources", title: "Tarjetas de recursos" },
    { name: "contact", title: "Llamado a contacto" },
  ],
  fields: [
    // Hero
    defineField({ name: "heroBadge", title: "Insignia", type: "string", group: "hero" }),
    defineField({ name: "heroTitle", title: "Título", type: "string", group: "hero" }),
    defineField({
      name: "heroSubtitle",
      title: "Subtítulo",
      type: "text",
      rows: 3,
      group: "hero",
    }),
    defineField({
      name: "heroCtaPrimary",
      title: "Botón principal (texto)",
      type: "string",
      group: "hero",
    }),
    defineField({
      name: "heroCtaSecondary",
      title: "Botón secundario (texto)",
      type: "string",
      group: "hero",
    }),
    // Misión
    defineField({ name: "missionEyebrow", title: "Antetítulo", type: "string", group: "mission" }),
    defineField({ name: "missionTitle", title: "Título", type: "string", group: "mission" }),
    defineField({
      name: "missionText",
      title: "Texto",
      type: "text",
      rows: 5,
      group: "mission",
    }),
    defineField({
      name: "missionLinkLabel",
      title: "Enlace (texto)",
      type: "string",
      group: "mission",
    }),
    // Sección noticias
    defineField({ name: "newsEyebrow", title: "Antetítulo", type: "string", group: "news" }),
    defineField({ name: "newsTitle", title: "Título", type: "string", group: "news" }),
    defineField({
      name: "newsText",
      title: "Descripción",
      type: "text",
      rows: 2,
      group: "news",
    }),
    defineField({
      name: "newsLinkLabel",
      title: "Enlace «ver todas» (texto)",
      type: "string",
      group: "news",
    }),
    // Tarjetas de recursos
    defineField({ name: "resourcesEyebrow", title: "Antetítulo", type: "string", group: "resources" }),
    defineField({ name: "resourcesTitle", title: "Título", type: "string", group: "resources" }),
    defineField({
      name: "resourceCards",
      title: "Tarjetas de recursos",
      type: "array",
      group: "resources",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            { name: "title", title: "Título", type: "string" },
            { name: "description", title: "Descripción", type: "text", rows: 2 },
            { name: "href", title: "Enlace (ruta)", type: "string" },
          ],
          preview: { select: { title: "title", subtitle: "href" } },
        }),
      ],
    }),
    // Contacto
    defineField({ name: "contactTitle", title: "Título", type: "string", group: "contact" }),
    defineField({
      name: "contactText",
      title: "Texto",
      type: "text",
      rows: 3,
      group: "contact",
    }),
    defineField({
      name: "contactButton",
      title: "Botón (texto)",
      type: "string",
      group: "contact",
    }),
  ],
  preview: { prepare: () => ({ title: "Página de inicio" }) },
});
