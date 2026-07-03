import type { Metadata } from "next";

import { ResourceListPage } from "@/components/ResourceList";
import { getSectionsSettings } from "@/lib/api";
import { sections } from "@/lib/sections";

export const metadata: Metadata = {
  title: "Datos",
  description:
    "Indicadores y datos sobre participación de mujeres y diversidades en STEM.",
};

export default async function DatosPage() {
  const settings = await getSectionsSettings();
  const s = sections.dato;
  return (
    <ResourceListPage
      type="dato"
      eyebrow={settings?.dato?.eyebrow ?? s.eyebrow}
      title={settings?.dato?.title ?? s.title}
      description={settings?.dato?.intro ?? s.description}
      emptyMessage={s.emptyMessage}
    />
  );
}
