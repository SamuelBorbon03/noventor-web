/**
 * Nav config compartido entre Header (desktop) y MobileNav (drawer).
 * Punto único para añadir, quitar o reordenar rutas.
 */
export const NAV_LINKS = [
  { label: "Capacidades",  href: "/capacidades" },
  { label: "Herramientas", href: "/herramientas" },
  { label: "Nosotros",     href: "/nosotros" },
] as const;

export const NAV_CTA = { label: "Contacto", href: "/contacto" } as const;
