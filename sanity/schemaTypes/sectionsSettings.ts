import { defineField, defineType } from "sanity";

// Objeto reutilizable para el encabezado editable de cada sección de recursos.
function sectionText(name: string, title: string) {
  return defineField({
    name,
    title,
    type: "object",
    options: { collapsible: true, collapsed: true },
    fields: [
      { name: "eyebrow", title: "Antetítulo", type: "string" },
      { name: "title", title: "Título", type: "string" },
      { name: "intro", title: "Introducción", type: "text", rows: 3 },
    ],
  });
}

export const sectionsSettings = defineType({
  name: "sectionsSettings",
  title: "Secciones (textos)",
  type: "document",
  fields: [
    defineField({
      name: "archiveTimelineUrl",
      title: "URL de la línea de tiempo (Archivos)",
      type: "url",
      description:
        "Enlace de inserción de KnightLab TimelineJS que se muestra en la página de Archivos.",
    }),
    sectionText("vinculo", "Vínculos"),
    sectionText("archivo", "Archivos"),
    sectionText("investigacion", "Investigaciones"),
    sectionText("publicacion", "Publicaciones"),
    sectionText("dato", "Datos"),
  ],
  preview: { prepare: () => ({ title: "Secciones (textos)" }) },
});
