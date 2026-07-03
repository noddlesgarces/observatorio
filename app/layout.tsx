import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";

import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

const SITE_NAME = "Observatorio de Género en Ciencia e Ingeniería · USM";

export const metadata: Metadata = {
  metadataBase: new URL("https://observatoriodegenero.usm.cl"),
  title: {
    default: SITE_NAME,
    template: `%s · Observatorio de Género USM`,
  },
  description:
    "Espacio interdisciplinario de reflexión y acción sobre las relaciones de género en la sociedad, con foco en la participación en ciencia e ingeniería. Universidad Técnica Federico Santa María.",
  keywords: [
    "género",
    "ciencia",
    "ingeniería",
    "STEM",
    "USM",
    "Universidad Técnica Federico Santa María",
    "observatorio",
    "mujeres en STEM",
  ],
  openGraph: {
    type: "website",
    locale: "es_CL",
    siteName: SITE_NAME,
    title: SITE_NAME,
    description:
      "Reflexión y acción sobre género en ciencia e ingeniería en la USM.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${sora.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-paper text-ink">{children}</body>
    </html>
  );
}
