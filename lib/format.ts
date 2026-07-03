const dateFormatter = new Intl.DateTimeFormat("es-CL", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

export function formatDate(iso?: string): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return dateFormatter.format(d);
}

export const categoryLabels: Record<string, string> = {
  noticia: "Noticia",
  evento: "Evento",
  investigacion: "Investigación",
  publicacion: "Publicación",
};
