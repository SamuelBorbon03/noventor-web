"use client";

import { usePathname } from "next/navigation";

/**
 * PageTransition — re-monta el contenedor cuando cambia la ruta y aplica
 * la animación CSS `animate-page-enter` definida en globals.css.
 *
 * Sin librerías externas (no framer-motion). Respeta prefers-reduced-motion
 * vía media query en globals.css.
 *
 * El `key={pathname}` fuerza un remount al navegar, lo cual reproduce la
 * animación sin necesidad de hooks de mount/unmount.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div key={pathname} className="animate-page-enter">
      {children}
    </div>
  );
}
