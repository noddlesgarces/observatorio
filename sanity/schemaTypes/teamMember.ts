import { defineField, defineType } from "sanity";

export const teamMember = defineType({
  name: "teamMember",
  title: "Integrante del equipo",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Nombre",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "name", maxLength: 96 },
    }),
    defineField({
      name: "role",
      title: "Rol / Área",
      type: "string",
    }),
    defineField({
      name: "photo",
      title: "Fotografía",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "degrees",
      title: "Títulos / grados",
      type: "array",
      of: [{ type: "string" }],
      description: "Un título por línea (ej. «Doctora en Filosofía, Universidad de Deusto»).",
    }),
    defineField({
      name: "bio",
      title: "Biografía",
      type: "array",
      of: [{ type: "block" }],
    }),
    defineField({
      name: "researchAreas",
      title: "Líneas de investigación",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "links",
      title: "Enlaces externos",
      type: "object",
      options: { collapsible: true, collapsed: true },
      fields: [
        { name: "website", title: "Sitio web / Academia", type: "url" },
        { name: "scholar", title: "Google Scholar", type: "url" },
        { name: "linkedin", title: "LinkedIn", type: "url" },
        { name: "orcid", title: "ORCID", type: "url" },
      ],
    }),
    defineField({
      name: "order",
      title: "Orden",
      type: "number",
      description: "Menor número = aparece antes.",
    }),
  ],
  orderings: [
    {
      title: "Orden",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
  preview: {
    select: { title: "name", subtitle: "role", media: "photo" },
  },
});
