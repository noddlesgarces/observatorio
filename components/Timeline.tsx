import { Container } from "./Container";

const DEFAULT_TIMELINE_URL =
  "https://cdn.knightlab.com/libs/timeline3/latest/embed/index.html?source=1_DZaLqTKyHMEYuoMvg6cFSkZ4ntJmuOiiL76aG29OLs&font=Default&lang=es&initial_zoom=2&height=650";

// Línea de tiempo interactiva (KnightLab TimelineJS) embebida por iframe.
// La URL puede sobrescribirse desde el CMS (sectionsSettings.archiveTimelineUrl).
export function Timeline({
  url = DEFAULT_TIMELINE_URL,
  title = "Línea de tiempo",
  intro,
}: {
  url?: string;
  title?: string;
  intro?: string;
}) {
  if (!url) return null;
  return (
    <section className="bg-soft py-14">
      <Container>
        <p className="text-sm font-semibold uppercase tracking-widest text-accent">
          Recorrido histórico
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold text-ink">{title}</h2>
        {intro && (
          <p className="mt-3 max-w-2xl leading-relaxed text-ink/75">{intro}</p>
        )}
        <div className="mt-8 overflow-hidden rounded-3xl border border-line bg-paper shadow-sm">
          <iframe
            src={url}
            title={title}
            loading="lazy"
            width="100%"
            height={650}
            frameBorder={0}
            allowFullScreen
            className="block h-[650px] w-full"
          />
        </div>
      </Container>
    </section>
  );
}
