// Configuración de entorno para Sanity.
// Si las variables no están definidas, se usan valores por defecto seguros para
// que el proyecto compile/arranque; el contenido real aparece tras configurar
// .env.local (ver README) y ejecutar el seed.

export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2024-10-01";

export const dataset =
  process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

export const projectId =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "placeholder";

// true cuando Sanity está realmente configurado (no es el placeholder).
export const isSanityConfigured = projectId !== "placeholder";
