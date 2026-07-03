import type { Metadata } from "next";

import { ResourceListPage } from "@/components/ResourceList";
import { getSectionsSettings } from "@/lib/api";
import { sections } from "@/lib/sections";

export const metadata: Metadata = {
  title: "Publicaciones",
  description:
    "Artículos, informes y material académico del Observatorio de Género USM.",
};

export default async function PublicacionesPage() {
  const settings = await getSectionsSettings();
  const s = sections.publicacion;
  return (
    <ResourceListPage
      type="publicacion"
      eyebrow={settings?.publicacion?.eyebrow ?? s.eyebrow}
      title={settings?.publicacion?.title ?? s.title}
      description={settings?.publicacion?.intro ?? s.description}
      emptyMessage={s.emptyMessage}
    />
  );
}
