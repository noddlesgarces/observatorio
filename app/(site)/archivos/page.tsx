import type { Metadata } from "next";

import { ResourceListPage } from "@/components/ResourceList";
import { Timeline } from "@/components/Timeline";
import { getSectionsSettings } from "@/lib/api";
import { sections } from "@/lib/sections";

export const metadata: Metadata = {
  title: "Archivos",
  description:
    "Hitos históricos de mujeres en la ciencia y la ingeniería de la USM.",
};

export default async function ArchivosPage() {
  const settings = await getSectionsSettings();
  const s = sections.archivo;

  return (
    <>
      <ResourceListPage
        type="archivo"
        eyebrow={settings?.archivo?.eyebrow ?? s.eyebrow}
        title={settings?.archivo?.title ?? s.title}
        description={settings?.archivo?.intro ?? s.description}
        emptyMessage={s.emptyMessage}
      />
      <Timeline url={settings?.archiveTimelineUrl} title="Mujeres en la USM: una línea de tiempo" />
    </>
  );
}
