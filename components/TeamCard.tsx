import Image from "next/image";
import Link from "next/link";

import type { TeamCardData } from "@/lib/content";

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase();
}

export function TeamCard({ member }: { member: TeamCardData }) {
  const inner = (
    <>
      <div className="relative h-24 w-24 overflow-hidden rounded-full ring-4 ring-soft">
        {member.imageUrl ? (
          <Image
            src={member.imageUrl}
            alt={member.name}
            fill
            sizes="96px"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-brand-gradient">
            <span className="font-display text-2xl font-bold text-white">
              {initials(member.name)}
            </span>
          </div>
        )}
      </div>
      <h3 className="mt-4 font-display text-base font-bold text-ink group-hover:text-brand">
        {member.name}
      </h3>
      {member.role && (
        <p className="mt-1 line-clamp-2 text-sm text-muted">{member.role}</p>
      )}
    </>
  );

  const className =
    "group flex h-full flex-col items-center rounded-2xl border border-line bg-paper p-6 text-center shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-brand/10";

  if (member.href) {
    return (
      <Link href={member.href} className={className}>
        {inner}
      </Link>
    );
  }

  return <article className={className}>{inner}</article>;
}
