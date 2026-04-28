/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,

  /**
   * Redirects 301 — Sprint A + B-2 · 2026-04-27.
   * Rutas eliminadas mapean a su equivalente en la nueva arquitectura.
   * Permanente porque la decisión de retirarlas es final.
   *
   * Sprint A: portal post-login + enfoque/impacto/soluciones/soporte.
   * Sprint B-2: /herramientas/aulentra (mockups por roles incompatibles
   *   con la arquitectura "vitrina + producto en herramienta externa").
   */
  async redirects() {
    return [
      { source: "/portal",                destination: "/",             permanent: true },
      { source: "/portal/:path*",         destination: "/",             permanent: true },
      { source: "/enfoque",               destination: "/nosotros",     permanent: true },
      { source: "/impacto",               destination: "/herramientas", permanent: true },
      { source: "/soluciones",            destination: "/herramientas", permanent: true },
      { source: "/soporte",               destination: "/contacto",     permanent: true },
      { source: "/herramientas/aulentra", destination: "/herramientas", permanent: true },
    ];
  },
};

export default nextConfig;
