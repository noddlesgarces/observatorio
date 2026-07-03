import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      // Assets servidos desde Sanity (imágenes subidas vía el seed / Studio)
      { protocol: "https", hostname: "cdn.sanity.io" },
      // Imágenes de respaldo referenciadas desde el sitio original
      { protocol: "https", hostname: "observatoriodegenero.usm.cl" },
    ],
  },
};

export default nextConfig;
