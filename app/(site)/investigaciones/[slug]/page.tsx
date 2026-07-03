import { notFound } from "next/navigation";

import { ResourceDetail } from "@/components/ResourceDetail";
import { loadResource, resourceMetadata, resourceStaticParams } from "@/lib/resource-page";

const TYPE = "investigacion" as const;

export async function generateStaticParams() {
  return resourceStaticParams(TYPE);
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata(props: Props) {
  const { slug } = await props.params;
  return resourceMetadata(slug, TYPE);
}

export default async function Page(props: Props) {
  const { slug } = await props.params;
  const { resource, fallback } = await loadResource(slug, TYPE);
  if (!resource && !fallback) notFound();
  return <ResourceDetail resource={resource} fallback={fallback} />;
}
