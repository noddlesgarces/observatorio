/**
 * Sanity Studio embebido en /studio.
 * Toda la edición de contenido ocurre aquí (requiere configurar .env.local).
 */
import { NextStudio } from "next-sanity/studio";

import config from "../../../sanity.config";

export const dynamic = "force-static";

export { metadata, viewport } from "next-sanity/studio";

export default function StudioPage() {
  return <NextStudio config={config} />;
}
