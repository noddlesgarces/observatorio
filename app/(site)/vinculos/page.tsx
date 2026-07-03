import type { Metadata } from "next";

import { ResourceListPage } from "@/components/ResourceList";
import { getSectionsSettings } from "@/lib/api";
import { sections } from "@/lib/sections";

export const metadata: Metadata = {
  title: "Vínculos",
  description: "Enlaces y redes de colaboración del Observatorio de Género USM.",
};

export default async function VinculosPage() {
  const settings = await getSectionsSettings();
  const s = sections.vinculo;
  return (
    <ResourceListPage
      type="vinculo"
      eyebrow={settings?.vinculo?.eyebrow ?? s.eyebrow}
      title={settings?.vinculo?.title ?? s.title}
      description={settings?.vinculo?.intro ?? s.description}
      emptyMessage={s.emptyMessage}
    />
  );
}
