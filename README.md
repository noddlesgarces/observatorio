# Observatorio de Género en Ciencia e Ingeniería · USM

Sitio web del Observatorio de Género en Ciencia e Ingeniería de la Universidad
Técnica Federico Santa María. Reemplazo moderno del sitio
[observatoriodegenero.usm.cl](https://observatoriodegenero.usm.cl/), construido
con **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4** y un CMS
**headless con Sanity** (Studio embebido en `/studio`).

## Características

- Rediseño moderno, responsive y accesible.
- Secciones: Inicio, Quiénes Somos, Noticias (listado + detalle), Vínculos,
  Archivos, Investigaciones, Publicaciones, Datos y Contacto.
- Gestión de contenido desde **Sanity Studio** embebido (`/studio`).
- **Funciona desde el primer arranque**: incluye contenido de respaldo real
  extraído del sitio original; al configurar y sembrar Sanity, ese contenido
  pasa a gestionarse desde el CMS.
- SEO: metadata, Open Graph, `sitemap.xml` y `robots.txt`.

## Requisitos

- Node.js 20.9+ (recomendado 22).
- Una cuenta gratuita en [sanity.io](https://www.sanity.io) (para el CMS).

## Puesta en marcha

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000). Sin configurar Sanity, el
sitio ya se ve con el contenido de respaldo.

## Configurar el CMS (Sanity)

1. Crea un proyecto gratuito en [sanity.io](https://www.sanity.io) (o ejecuta
   `npm create sanity@latest` y reutiliza su Project ID).
2. Copia `.env.local.example` a `.env.local` y completa:
   - `NEXT_PUBLIC_SANITY_PROJECT_ID`
   - `NEXT_PUBLIC_SANITY_DATASET` (normalmente `production`)
   - `SANITY_API_WRITE_TOKEN` (token con permisos de escritura, solo para el seed)
3. En el panel de Sanity, agrega `http://localhost:3000` (y tu dominio de
   producción) en **API → CORS Origins**, con credenciales habilitadas.
4. Arranca y entra a [http://localhost:3000/studio](http://localhost:3000/studio)
   para editar el contenido.

## Sembrar contenido real

Con `.env.local` configurado (incluido el token de escritura):

```bash
npm run seed
```

Esto crea/actualiza la configuración del sitio, la página «Quiénes Somos», el
equipo y las noticias, descargando las imágenes de portada desde el sitio
original y subiéndolas como assets de Sanity. Es idempotente (se puede repetir).

## Scripts

| Script          | Descripción                         |
| --------------- | ----------------------------------- |
| `npm run dev`   | Servidor de desarrollo (Turbopack). |
| `npm run build` | Build de producción.                |
| `npm run start` | Sirve el build de producción.       |
| `npm run lint`  | ESLint.                             |
| `npm run seed`  | Importa el contenido real a Sanity. |

## Estructura

```
app/
  (site)/            # Páginas públicas (con header/footer)
  studio/            # Sanity Studio embebido (/studio)
  sitemap.ts, robots.ts
components/           # UI (Header, Footer, Hero, cards, etc.)
lib/                 # Consultas GROQ, tipos, fetch, contenido de respaldo
sanity/              # Cliente, esquemas y configuración del Studio
scripts/seed.ts      # Importador de contenido
```

## Despliegue

Recomendado en [Vercel](https://vercel.com): importa el repositorio, define las
mismas variables de entorno y agrega el dominio en los CORS Origins de Sanity.
Cambia la constante `SITE_URL` en `app/sitemap.ts` y `app/robots.ts`, y
`metadataBase` en `app/layout.tsx`, por tu dominio final.

## Notas

- El contenido de respaldo (`lib/fallback.ts`) referencia imágenes del sitio
  original. Tras sembrar Sanity, conviene revisar textos completos de cada
  noticia y subir las fotografías del equipo desde el Studio.
