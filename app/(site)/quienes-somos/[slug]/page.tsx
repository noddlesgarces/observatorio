import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { TeamMemberDetail } from "@/components/TeamMemberDetail";
import { getTeamSlugs } from "@/lib/api";
import { getTeamMemberForDetail, getTeamMemberSlugs } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const sanitySlugs = await getTeamSlugs();
  const slugs = new Set<string>([...getTeamMemberSlugs(), ...sanitySlugs]);
  return Array.from(slugs).map((slug) => ({ slug }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { slug } = await props.params;
  const member = await getTeamMemberForDetail(slug);
  if (!member) return { title: "Integrante no encontrado" };
  return {
    title: member.name,
    description: member.role ?? `Integrante del Observatorio de Género USM: ${member.name}.`,
  };
}

export default async function TeamMemberPage(props: Props) {
  const { slug } = await props.params;
  const member = await getTeamMemberForDetail(slug);
  if (!member) notFound();
  return <TeamMemberDetail member={member} />;
}
