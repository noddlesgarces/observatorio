// Layout aislado para el Studio: ocupa toda la pantalla, sin el header/footer
// del sitio público.
export default function StudioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div style={{ height: "100dvh" }}>{children}</div>;
}
