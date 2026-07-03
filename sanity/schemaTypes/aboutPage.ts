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

export const aboutPage = defineType({
  name: "aboutPage",
  title: "Página: Quiénes Somos",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Título",
      type: "string",
      initialValue: "Quiénes Somos",
    }),
    defineField({
      name: "intro",
      title: "Introducción",
      type: "text",
      rows: 4,
    }),
    defineField({ name: "mission", title: "Misión", ...richText }),
    defineField({ name: "vision", title: "Visión", ...richText }),
    defineField({ name: "history", title: "Historia", ...richText }),
    defineField({
      name: "coverImage",
      title: "Imagen destacada",
      type: "image",
      options: { hotspot: true },
    }),
  ],
  preview: { prepare: () => ({ title: "Quiénes Somos" }) },
});
