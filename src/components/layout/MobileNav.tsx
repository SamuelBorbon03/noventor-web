"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import { NAV_LINKS, NAV_CTA } from "./nav-config";

/**
 * MobileNav — botón hamburger + card flotante premium.
 * Card baja desde cerca del botón, ancho compacto (~380px o full en pantallas chicas).
 * No es un drawer lateral. Cierra al navegar, Escape, click afuera.
 */
export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={open}
        aria-controls="mobile-nav-card"
        className="md:hidden inline-flex items-center justify-center w-10 h-10 -mr-2 text-ivory hover:text-gold transition-colors"
      >
        {open ? (
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
            <line x1="5" y1="5"  x2="17" y2="17" />
            <line x1="17" y1="5" x2="5"  y2="17" />
          </svg>
        ) : (
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
            <line x1="3" y1="6"  x2="19" y2="6" />
            <line x1="3" y1="11" x2="19" y2="11" />
            <line x1="3" y1="16" x2="19" y2="16" />
          </svg>
        )}
      </button>

      {/* Backdrop */}
      <div
        onClick={() => setOpen(false)}
        aria-hidden="true"
        className={cn(
          "md:hidden fixed inset-0 z-40 bg-obsidian/70 backdrop-blur-sm transition-opacity duration-300",
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
      />

      {/* Card flotante */}
      <div
        id="mobile-nav-card"
        role="dialog"
        aria-modal="true"
        aria-label="Menú"
        className={cn(
          "md:hidden fixed z-50 top-[5rem] right-4 left-4 sm:left-auto sm:w-[380px]",
          "origin-top-right transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
          open
            ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
            : "opacity-0 scale-95 -translate-y-2 pointer-events-none"
        )}
      >
        <div className="flex flex-col max-h-[calc(100dvh-6rem)] rounded-card bg-surface-elevated border border-gold/20 overflow-hidden shadow-[0_24px_60px_-12px_rgba(0,0,0,0.85),0_0_0_1px_rgba(216,194,156,0.08)] ring-1 ring-gold/5">
          <div className="h-[2px] bg-gold-gradient shrink-0" />

          <div className="flex items-center justify-between px-5 py-3 border-b border-border-soft shrink-0">
            <span className="font-mono text-caption uppercase tracking-[0.22em] text-gold/80">
              Menú
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Cerrar"
              className="inline-flex items-center justify-center w-8 h-8 -mr-1 text-ivory/60 hover:text-gold transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <line x1="5" y1="5"  x2="15" y2="15" />
                <line x1="15" y1="5" x2="5"  y2="15" />
              </svg>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto overscroll-contain">
            <nav aria-label="Navegación principal mobile" className="flex flex-col px-3 py-2">
              <Link
                href="/"
                className={cn(
                  "px-3 py-3 rounded-md text-body font-medium transition-colors",
                  pathname === "/" ? "text-gold bg-gold/5" : "text-ivory hover:bg-surface-hover"
                )}
              >
                Inicio
              </Link>
              {NAV_LINKS.map((link) => {
                const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "px-3 py-3 rounded-md text-body font-medium transition-colors",
                      active ? "text-gold bg-gold/5" : "text-ivory hover:bg-surface-hover"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <div className="px-5 pb-2">
              <Link
                href={NAV_CTA.href}
                className="flex items-center justify-center w-full px-5 py-3 rounded-[6px] bg-gold-gradient text-obsidian font-semibold text-small tracking-wide"
              >
                {NAV_CTA.label}
              </Link>
            </div>

            <div className="px-5 pb-5">
              <a
                href="/contacto"
                className="flex items-center justify-center w-full px-5 py-3 rounded-[6px] border border-gold/40 text-gold font-medium text-small tracking-wide hover:bg-gold/5 transition-colors"
              >
                Contacto
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
