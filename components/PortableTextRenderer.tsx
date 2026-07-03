import Image from "next/image";
import { PortableText, type PortableTextBlock } from "next-sanity";

import { urlForImage } from "@/sanity/image";

export function PortableTextRenderer({
  value,
}: {
  value?: PortableTextBlock[];
}) {
  if (!value || value.length === 0) return null;
  return (
    <div className="prose-og max-w-none">
      <PortableText
        value={value}
        components={{
          types: {
            image: ({ value }) => {
              if (!value?.asset?._ref) return null;
              const url = urlForImage(value).width(1200).url();
              return (
                <figure className="my-8">
                  <div className="relative aspect-[16/9] overflow-hidden rounded-2xl">
                    <Image
                      src={url}
                      alt={value.alt ?? ""}
                      fill
                      sizes="(max-width: 768px) 100vw, 768px"
                      className="object-cover"
                    />
                  </div>
                  {value.alt && (
                    <figcaption className="mt-2 text-center text-sm text-muted">
                      {value.alt}
                    </figcaption>
                  )}
                </figure>
              );
            },
          },
        }}
      />
    </div>
  );
}

// Render simple de párrafos de texto plano (para datos de respaldo).
export function Paragraphs({ items }: { items: string[] }) {
  return (
    <div className="prose-og max-w-none">
      {items.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </div>
  );
}
