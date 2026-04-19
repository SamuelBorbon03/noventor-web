/**
 * Nav config compartido entre Header (desktop) y MobileNav (drawer).
 * Punto único para añadir, quitar o reordenar rutas.
 */
export const NAV_LINKS = [
  { label: "Enfoque",    href: "/enfoque" },
  { label: "Impacto",    href: "/impacto" },
  { label: "Soluciones", href: "/soluciones" },
  { label: "Nosotros",   href: "/nosotros" },
] as const;

export const NAV_CTA = { label: "Hablemos", href: "/contacto" } as const;
