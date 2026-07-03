import type { Metadata } from "next";

import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import {
  Paragraphs,
  PortableTextRenderer,
} from "@/components/PortableTextRenderer";
import { TeamCard } from "@/components/TeamCard";
import { getAbout } from "@/lib/api";
import { getTeamCards } from "@/lib/content";
import { fallbackAbout } from "@/lib/fallback";

export const metadata: Metadata = {
  title: "Quiénes Somos",
  description:
    "Historia, misión y equipo del Observatorio de Género en Ciencia e Ingeniería de la Universidad Técnica Federico Santa María.",
};

export default async function QuienesSomosPage() {
  const [about, team] = await Promise.all([getAbout(), getTeamCards()]);

  const intro = about?.intro ?? fallbackAbout.intro;

  return (
    <>
      <PageHeader
        eyebrow="El Observatorio"
        title="Quiénes Somos"
        description={intro}
      />

      <Container className="grid gap-14 py-16 lg:grid-cols-3">
        <section className="lg:col-span-2 lg:border-r lg:border-line lg:pr-12">
          <Block title="Historia">
            {about?.history?.length ? (
              <PortableTextRenderer value={about.history} />
            ) : (
              <Paragraphs items={fallbackAbout.history} />
            )}
          </Block>

          <Block title="Visión">
            {about?.vision?.length ? (
              <PortableTextRenderer value={about.vision} />
            ) : (
              <Paragraphs items={fallbackAbout.vision} />
            )}
          </Block>
        </section>

        <aside className="lg:pt-2">
          <div className="sticky top-24 rounded-3xl bg-soft p-7">
            <h3 className="font-display text-lg font-bold text-ink">
              Nuestra misión
            </h3>
            <div className="mt-3 text-sm leading-relaxed text-ink/75">
              {about?.mission?.length ? (
                <PortableTextRenderer value={about.mission} />
              ) : (
                <Paragraphs items={fallbackAbout.mission} />
              )}
            </div>
          </div>
        </aside>
      </Container>

      {/* Equipo */}
      <section className="bg-soft py-16">
        <Container>
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">
            Nuestro equipo
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-ink">
            Las personas del Observatorio
          </h2>
          <div className="mt-10 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
            {team.map((member) => (
              <TeamCard key={member.id} member={member} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

function Block({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-12 last:mb-0">
      <h2 className="mb-4 font-display text-2xl font-bold text-ink">{title}</h2>
      {children}
    </div>
  );
}
