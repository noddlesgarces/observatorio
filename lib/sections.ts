import type { ResourceType } from "./types";

// Configuración de cada sección de recursos: ruta base (para construir los
// enlaces /seccion/slug), textos por defecto y mensaje cuando está vacía.
export type SectionConfig = {
  type: ResourceType;
  basePath: string;
  eyebrow: string;
  title: string;
  description: string;
  emptyMessage: string;
};

export const sections: Record<ResourceType, SectionConfig> = {
  vinculo: {
    type: "vinculo",
    basePath: "/vinculos",
    eyebrow: "Red",
    title: "Vínculos",
    description:
      "Organizaciones, redes y recursos de género en ciencia y tecnología con los que colaboramos y que recomendamos.",
    emptyMessage: "Pronto encontrarás aquí nuestros vínculos y redes de colaboración.",
  },
  archivo: {
    type: "archivo",
    basePath: "/archivos",
    eyebrow: "Memoria",
    title: "Archivos",
    description:
      "Hitos históricos de mujeres en la ciencia y la ingeniería de la USM, para visibilizar lo que ha sido excluido de nuestra memoria.",
    emptyMessage: "Pronto encontrarás aquí documentos y registros de nuestra memoria histórica.",
  },
  investigacion: {
    type: "investigacion",
    basePath: "/investigaciones",
    eyebrow: "Conocimiento",
    title: "Investigaciones",
    description:
      "Proyectos, estudios y líneas de investigación sobre género en ciencia e ingeniería.",
    emptyMessage: "Pronto encontrarás aquí nuestros proyectos e investigaciones.",
  },
  publicacion: {
    type: "publicacion",
    basePath: "/publicaciones",
    eyebrow: "Academia",
    title: "Publicaciones",
    description:
      "Artículos, informes, discursos y material académico del Observatorio.",
    emptyMessage: "Pronto encontrarás aquí nuestras publicaciones y material académico.",
  },
  dato: {
    type: "dato",
    basePath: "/datos",
    eyebrow: "Indicadores",
    title: "Datos",
    description:
      "Indicadores sobre la participación de mujeres y diversidades en STEM.",
    emptyMessage: "Pronto publicaremos aquí indicadores y datos sobre género en STEM.",
  },
};

// Ruta base de una sección a partir de su tipo (para enlazar al detalle).
export function basePathForType(type: ResourceType): string {
  return sections[type]?.basePath ?? "/";
}
