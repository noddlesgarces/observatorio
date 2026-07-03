import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { getSettings } from "@/lib/api";

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getSettings();

  return (
    <div className="flex min-h-dvh flex-col">
      <Header shortTitle={settings?.shortTitle} />
      <main className="flex-1">{children}</main>
      <Footer settings={settings} />
    </div>
  );
}
