import { defineField, defineType } from "sanity";

const richText = {
  type: "array" as const,
  of: [
    { type: "block" as const },
    {
      type: "image" as const,
      options: { hotspot: true },
      fields: [{ name: "alt", title: "Texto alternativo", type: "string" }],
    },
  ],
};

export const resourceItem = defineType({
  name: "resourceItem",
  title: "Recurso",
  type: "document",
  description:
    "Vínculos, archivos, investigaciones, publicaciones y datos. Se filtran por tipo en cada sección.",
  fields: [
    defineField({
      name: "title",
      title: "Título",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      description: "Identificador para la URL (ej: /publicaciones/mi-slug).",
    }),
    defineField({
      name: "type",
      title: "Tipo",
      type: "string",
      options: {
        list: [
          { title: "Vínculo", value: "vinculo" },
          { title: "Archivo", value: "archivo" },
          { title: "Investigación", value: "investigacion" },
          { title: "Publicación", value: "publicacion" },
          { title: "Dato", value: "dato" },
        ],
        layout: "dropdown",
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "description",
      title: "Descripción",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "url",
      title: "Enlace externo (URL)",
      type: "url",
      description:
        "Si se completa, la tarjeta abre este enlace externo en vez de la página de detalle interna.",
    }),
    defineField({ name: "body", title: "Contenido", ...richText }),
    defineField({
      name: "file",
      title: "Archivo adjunto",
      type: "file",
    }),
    defineField({
      name: "coverImage",
      title: "Imagen",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "date",
      title: "Fecha",
      type: "date",
    }),
  ],
  orderings: [
    {
      title: "Fecha (más reciente primero)",
      name: "dateDesc",
      by: [{ field: "date", direction: "desc" }],
    },
  ],
  preview: {
    select: { title: "title", subtitle: "type", media: "coverImage" },
  },
});
