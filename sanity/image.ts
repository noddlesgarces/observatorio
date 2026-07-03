import {
  createImageUrlBuilder,
  type SanityImageSource,
} from "@sanity/image-url";

import { dataset, projectId } from "./env";

const builder = createImageUrlBuilder({ projectId, dataset });

// Construye una URL de imagen de Sanity a partir de una referencia de asset.
export function urlForImage(source: SanityImageSource) {
  return builder.image(source).auto("format").fit("max");
}
