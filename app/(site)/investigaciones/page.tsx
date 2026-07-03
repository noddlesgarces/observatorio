import type { Metadata } from "next";

import { ResourceListPage } from "@/components/ResourceList";
import { getSectionsSettings } from "@/lib/api";
import { sections } from "@/lib/sections";

export const metadata: Metadata = {
  title: "Investigaciones",
  description:
    "Proyectos y estudios del Observatorio de Género en Ciencia e Ingeniería USM.",
};

export default async function InvestigacionesPage() {
  const settings = await getSectionsSettings();
  const s = sections.investigacion;
  return (
    <ResourceListPage
      type="investigacion"
      eyebrow={settings?.investigacion?.eyebrow ?? s.eyebrow}
      title={settings?.investigacion?.title ?? s.title}
      description={settings?.investigacion?.intro ?? s.description}
      emptyMessage={s.emptyMessage}
    />
  );
}
