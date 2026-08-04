"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { NAV_PRIMARY, NAV_SECONDARY, AdminNavGroup } from "./admin-nav";

/**
 * AdminSidebar — navegación lateral del panel (escritorio, ≥ lg).
 *
 * Las 7 secciones definidas en el wireframe. En móvil/tablet (< lg) este aside
 * queda oculto y la navegación la provee AdminMobileNav (drawer), que comparte
 * la misma config de secciones desde ./admin-nav.
 */
export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside
      className="hidden lg:flex flex-col w-[260px] shrink-0 h-screen sticky top-0 border-r border-border-soft bg-surface-elevated/40 backdrop-blur-sm"
      aria-label="Navegación del panel"
    >
      {/* Brand header */}
      <div className="px-6 py-7 border-b border-border-soft/80">
        <Link href="/admin/dashboard" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-lg bg-surface border border-gold/25 flex items-center justify-center shadow-[0_0_18px_rgba(216,194,156,0.12)] group-hover:border-gold/40 transition-colors">
            <Image
              src="/brand/noventor_isotipo_transparent.png"
              alt=""
              width={22}
              height={22}
              className="object-contain"
            />
          </div>
          <div className="leading-tight">
            <div className="text-small font-bold text-ivory">Noventor</div>
            <div className="text-[10px] uppercase tracking-[0.22em] text-gold/70 mt-0.5">Holding · Panel</div>
          </div>
        </Link>
      </div>

      {/* Nav sections */}
      <nav className="flex-1 overflow-y-auto py-6 px-3 space-y-8">
        <AdminNavGroup label="Operación" items={NAV_PRIMARY} pathname={pathname} />
        <AdminNavGroup label="Gestión" items={NAV_SECONDARY} pathname={pathname} />
      </nav>

      {/* Footer del sidebar — firma institucional */}
      <div className="px-6 py-5 border-t border-border-soft/80">
        <div className="text-[10px] uppercase tracking-[0.28em] text-gold/60 mb-1.5">Holding tecnológico</div>
        <div className="font-serif text-[18px] leading-none text-ivory">
          Noventor <span className="bg-gold-gradient bg-clip-text text-transparent">S.A.S</span>
        </div>
      </div>
    </aside>
  );
}
