"use client";

import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import { NAV_PRIMARY, NAV_SECONDARY, AdminNavGroup } from "./admin-nav";

/**
 * AdminMobileNav — drawer de navegación deslizante para móvil/tablet (< lg),
 * donde el AdminSidebar (hidden lg:flex) no está disponible. Reutiliza la misma
 * configuración de secciones que el sidebar. Se cierra al navegar, con Escape o
 * al tocar el backdrop.
 */
export function AdminMobileNav({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname();

  // Cierra el drawer cuando cambia la ruta (tras navegar a otra sección).
  useEffect(() => {
    onClose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // Escape para cerrar + bloquear el scroll del body mientras está abierto.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <div className="lg:hidden">
      {/* Backdrop */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className={cn(
          "fixed inset-0 z-40 bg-obsidian/70 backdrop-blur-sm transition-opacity duration-300",
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
      />

      {/* Drawer lateral */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Navegación del panel"
        className={cn(
          "fixed left-0 top-0 z-50 h-[100dvh] w-[280px] max-w-[85vw] flex flex-col",
          "bg-surface-elevated border-r border-gold/15 shadow-[0_24px_60px_-12px_rgba(0,0,0,0.85)]",
          "transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="h-[2px] bg-gold-gradient shrink-0" />

        {/* Brand + cerrar */}
        <div className="px-5 py-5 border-b border-border-soft/80 flex items-center justify-between shrink-0">
          <Link href="/admin/dashboard" onClick={onClose} className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-surface border border-gold/25 flex items-center justify-center">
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
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar menú"
            className="inline-flex items-center justify-center w-9 h-9 -mr-1 text-ivory/60 hover:text-gold transition-colors"
          >
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <line x1="5" y1="5" x2="15" y2="15" />
              <line x1="15" y1="5" x2="5" y2="15" />
            </svg>
          </button>
        </div>

        {/* Secciones */}
        <nav className="flex-1 overflow-y-auto py-5 px-3 space-y-7">
          <AdminNavGroup label="Operación" items={NAV_PRIMARY} pathname={pathname} onNavigate={onClose} />
          <AdminNavGroup label="Gestión" items={NAV_SECONDARY} pathname={pathname} onNavigate={onClose} />
        </nav>

        {/* Footer */}
        <div className="px-5 py-4 border-t border-border-soft/80 shrink-0">
          <Link
            href="/"
            onClick={onClose}
            className="inline-flex items-center gap-2 text-caption text-ivory/55 hover:text-gold transition-colors"
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7.5 2.5 L4 6 L7.5 9.5" />
            </svg>
            Volver al sitio
          </Link>
        </div>
      </aside>
    </div>
  );
}
