import type { StructureResolver } from "sanity/structure";

// Estructura del Studio: singletons (Inicio, Quiénes Somos, Secciones,
// Configuración) separados de las colecciones (Noticias, Equipo, Recursos).
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Contenido")
    .items([
      S.listItem()
        .title("Página de inicio")
        .id("homePage")
        .child(S.document().schemaType("homePage").documentId("homePage")),
      S.listItem()
        .title("Quiénes Somos")
        .id("aboutPage")
        .child(S.document().schemaType("aboutPage").documentId("aboutPage")),
      S.listItem()
        .title("Secciones (textos)")
        .id("sectionsSettings")
        .child(
          S.document()
            .schemaType("sectionsSettings")
            .documentId("sectionsSettings"),
        ),
      S.listItem()
        .title("Configuración del sitio")
        .id("siteSettings")
        .child(
          S.document().schemaType("siteSettings").documentId("siteSettings"),
        ),
      S.divider(),
      S.documentTypeListItem("post").title("Noticias"),
      S.documentTypeListItem("teamMember").title("Equipo"),
      S.documentTypeListItem("resourceItem").title("Recursos"),
    ]);
