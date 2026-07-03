import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-soft px-6 text-center">
      <p className="font-display text-7xl font-extrabold text-gradient">404</p>
      <h1 className="mt-4 font-display text-2xl font-bold text-ink">
        Página no encontrada
      </h1>
      <p className="mt-2 max-w-md text-muted">
        La página que buscas no existe o fue movida.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-full bg-brand-gradient px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.03]"
      >
        Volver al inicio
      </Link>
    </main>
  );
}
