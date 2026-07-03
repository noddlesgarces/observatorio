import type { Metadata } from "next";

import Link from "next/link";

import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { getSettings } from "@/lib/api";
import { CONTACT_EMAIL } from "@/lib/nav";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Contacta al Observatorio de Género en Ciencia e Ingeniería de la USM.",
};

export default async function ContactoPage() {
  const settings = await getSettings();
  const email = settings?.email || CONTACT_EMAIL;

  return (
    <>
      <PageHeader
        eyebrow="Hablemos"
        title="Contacto"
        description="¿Tienes una consulta, propuesta de colaboración o quieres conocer nuestro trabajo? Escríbenos."
      />
      <Container className="grid gap-10 py-16 md:grid-cols-2">
        <div className="rounded-3xl border border-line bg-paper p-8">
          <h2 className="font-display text-xl font-bold text-ink">
            Correo electrónico
          </h2>
          <p className="mt-2 text-muted">
            Te responderemos lo antes posible.
          </p>
          <a
            href={`mailto:${email}`}
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand-gradient px-5 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.03]"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden>
              <rect
                x="3"
                y="5"
                width="18"
                height="14"
                rx="2"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <path
                d="m4 7 8 6 8-6"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
            {email}
          </a>
        </div>

        <div className="rounded-3xl bg-soft p-8">
          <h2 className="font-display text-xl font-bold text-ink">
            Universidad Técnica Federico Santa María
          </h2>
          <p className="mt-3 leading-relaxed text-ink/75">
            Observatorio de Género en Ciencia e Ingeniería
          </p>
          <p className="mt-1 leading-relaxed text-muted">
            Valparaíso · Santiago, Chile
          </p>
          <div className="mt-6 border-t border-line pt-6 text-sm text-muted">
            <p>
              Para gestión de contenidos del sitio, ingresa al{" "}
              <Link
                href="/studio"
                className="font-semibold text-brand hover:text-accent"
              >
                panel de administración
              </Link>
              .
            </p>
          </div>
        </div>
      </Container>
    </>
  );
}
