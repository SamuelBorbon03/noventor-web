"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Wordmark } from "@/components/ui/Wordmark";
import { cn } from "@/lib/cn";
import { type NoventorSession } from "@/lib/noventor-auth";
import { roleLabel } from "@/lib/noventor-mock-data";

interface PortalTopBarProps {
  session: NoventorSession;
  onLogout: () => void;
}

/**
 * Top bar del Portal Empresarial — Bloque 1 (header contextual).
 * Izquierda: wordmark Noventor (marca del holding).
 * Centro/derecha: chip con organización del usuario + rol + avatar con menú.
 */
export function PortalTopBar({ session, onLogout }: PortalTopBarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMenuOpen(false); };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-30 bg-obsidian/95 backdrop-blur-md border-b border-border-soft">
      <div className="h-16 px-5 md:px-8 flex items-center justify-between gap-4">
        {/* Wordmark Noventor — ancla al holding */}
        <Link href="/portal" aria-label="Portal Empresarial · Inicio" className="inline-flex items-center shrink-0">
          <Wordmark tone="ivory" size="sm" withSymbol />
        </Link>

        {/* Contexto organizacional — visible solo en md+ para no saturar mobile */}
        <div className="hidden md:flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-[6px] bg-gold-gradient flex items-center justify-center text-obsidian font-semibold text-small shrink-0">
            {session.organization.initials}
          </div>
          <div className="min-w-0">
            <p className="text-small font-semibold text-ivory truncate leading-tight">
              {session.organization.name}
            </p>
            <p className="text-caption text-ivory/55 truncate tracking-[0.04em]">
              {roleLabel(session.user.roles)}
            </p>
          </div>
        </div>

        {/* Avatar + menú usuario */}
        <div ref={menuRef} className="relative">
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-haspopup="menu"
            className={cn(
              "inline-flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-pill border transition-colors",
              menuOpen
                ? "border-gold/40 bg-gold/5"
                : "border-border-strong/50 hover:border-gold/30"
            )}
          >
            <span className="w-8 h-8 rounded-full bg-obsidian border border-gold/40 flex items-center justify-center text-gold font-semibold text-small">
              {session.user.initials}
            </span>
            <span className="hidden sm:inline text-small text-ivory font-medium max-w-[140px] truncate">
              {session.user.name}
            </span>
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={cn("text-ivory/60 transition-transform duration-300", menuOpen && "rotate-180")}>
              <polyline points="2,3.5 5,6.5 8,3.5" />
            </svg>
          </button>

          <div
            role="menu"
            className={cn(
              "absolute right-0 top-full mt-2 w-[260px] origin-top-right",
              "transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]",
              menuOpen ? "opacity-100 scale-100 pointer-events-auto" : "opacity-0 scale-95 pointer-events-none"
            )}
          >
            <div className="rounded-card bg-surface-elevated border border-gold/20 shadow-[0_24px_60px_-12px_rgba(0,0,0,0.75)] ring-1 ring-gold/5 overflow-hidden">
              <div className="h-[2px] bg-gold-gradient" />

              {/* Contexto del usuario dentro del menú */}
              <div className="p-4 border-b border-border-soft">
                <p className="text-small font-semibold text-ivory truncate">{session.user.name}</p>
                <p className="text-caption text-ivory/55 truncate tracking-[0.04em] normal-case">
                  {session.user.email}
                </p>

                {/* Chip org — visible aquí para mobile donde no aparece en la barra */}
                <div className="mt-3 md:hidden inline-flex items-center gap-2">
                  <span className="w-6 h-6 rounded-[4px] bg-gold-gradient flex items-center justify-center text-obsidian font-semibold text-[9pt]">
                    {session.organization.initials}
                  </span>
                  <span className="text-caption text-ivory/75 tracking-normal normal-case">
                    {session.organization.name}
                  </span>
                </div>
              </div>

              <div className="py-2">
                <MenuItem disabled>Mi perfil</MenuItem>
                <MenuItem disabled>Cambiar contraseña</MenuItem>
              </div>
              <div className="border-t border-border-soft py-2">
                <button
                  type="button"
                  onClick={onLogout}
                  className="w-full text-left px-4 py-2 text-small text-ivory/80 hover:text-gold hover:bg-gold/5 transition-colors"
                >
                  Cerrar sesión
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function MenuItem({ children, disabled }: { children: React.ReactNode; disabled?: boolean }) {
  return (
    <button
      type="button"
      disabled={disabled}
      title={disabled ? "Disponible pronto" : undefined}
      className={cn(
        "w-full text-left px-4 py-2 text-small transition-colors",
        disabled
          ? "text-ivory/40 cursor-not-allowed"
          : "text-ivory/80 hover:text-gold hover:bg-gold/5"
      )}
    >
      {children}
      {disabled && <span className="ml-2 text-[9pt] text-ivory/30">· pronto</span>}
    </button>
  );
}
