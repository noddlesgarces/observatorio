import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Configuración del sitio",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Nombre del sitio",
      type: "string",
      initialValue: "Observatorio de Género en Ciencia e Ingeniería",
    }),
    defineField({
      name: "shortTitle",
      title: "Nombre corto",
      type: "string",
      initialValue: "Observatorio de Género",
    }),
    defineField({
      name: "mission",
      title: "Misión (texto del footer/hero)",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "email",
      title: "Correo de contacto",
      type: "string",
      initialValue: "observatorio.genero@usm.cl",
    }),
    defineField({
      name: "socials",
      title: "Redes sociales",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "platform", title: "Plataforma", type: "string" },
            { name: "url", title: "URL", type: "url" },
          ],
        },
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "Configuración del sitio" }) },
});
