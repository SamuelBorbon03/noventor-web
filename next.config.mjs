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

  /**
   * Cabeceras de seguridad — aplican a todo el sitio.
   * - X-Frame-Options + CSP frame-ancestors: impiden incrustar el sitio (y el
   *   login del panel) en un iframe atacante → anti-clickjacking.
   * - HSTS: fuerza HTTPS.
   * - nosniff + Referrer-Policy: endurecimientos estándar.
   */
  async headers() {
    const securityHeaders = [
      { key: "X-Frame-Options", value: "DENY" },
      { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
    ];
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
