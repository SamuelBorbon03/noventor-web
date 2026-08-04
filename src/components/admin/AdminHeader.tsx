"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import type { AdminProfile } from "@/lib/admin-auth";
import { AdminAvatar } from "./AdminAvatar";

interface AdminHeaderProps {
  profile: AdminProfile;
  onLogout: () => void;
  /** Título dinámico según la ruta */
  title?: string;
  /** Abre el drawer de navegación en móvil/tablet (< lg) */
  onMenuClick?: () => void;
}

export function AdminHeader({ profile, onLogout, title = "Dashboard", onMenuClick }: AdminHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, [menuOpen]);

  return (
    <header className="h-[72px] sticky top-0 z-20 bg-obsidian/90 backdrop-blur-md border-b border-border-soft flex items-center justify-between px-4 sm:px-6 lg:px-10">
      <div className="flex items-center gap-2 sm:gap-3 min-w-0">
        {/* Hamburguesa — solo < lg; abre el drawer de navegación */}
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Abrir menú de navegación"
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 -ml-2 shrink-0 text-ivory hover:text-gold transition-colors"
        >
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
            <line x1="3" y1="6" x2="19" y2="6" />
            <line x1="3" y1="11" x2="19" y2="11" />
            <line x1="3" y1="16" x2="19" y2="16" />
          </svg>
        </button>
        <div className="min-w-0">
          <div className="text-[10px] uppercase tracking-[0.22em] text-ivory/40">Panel · Noventor Holding</div>
          <h1 className="text-h3 font-bold text-ivory leading-none mt-1 truncate">{title}</h1>
        </div>
      </div>

      <div className="flex items-center gap-5">
        {/* Volver al sitio público — toggle práctico arriba a la derecha */}
        <Link
          href="/"
          className="group hidden sm:inline-flex items-center gap-2 px-3 py-2 rounded-pill border border-border-soft bg-surface hover:bg-surface-elevated hover:border-gold/30 text-caption text-ivory/65 hover:text-ivory transition-all"
          title="Volver al sitio público de Noventor"
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="text-ivory/45 group-hover:text-gold transition-colors">
            <path d="M7.5 2.5 L4 6 L7.5 9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="font-medium tracking-wide">Volver al sitio</span>
        </Link>

        {/* Separador gradiente sutil */}
        <div className="hidden md:block h-8 w-px bg-gradient-to-b from-transparent via-gold/30 to-transparent" />

        {/* Menú de perfil */}
        <div className="relative" ref={menuRef}>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="flex items-center gap-3 px-2 py-1.5 rounded-lg hover:bg-surface-elevated transition-colors"
            aria-label="Abrir menú de perfil"
            aria-expanded={menuOpen}
          >
            <AdminAvatar profile={profile} size="md" />
            <div className="hidden md:block text-left leading-tight">
              <div className="text-small font-semibold text-ivory">{profile.firstName}</div>
              <div className="text-caption text-ivory/50">{profile.role}</div>
            </div>
            <svg
              width="10" height="10" viewBox="0 0 10 10" fill="none"
              className={`text-ivory/40 transition-transform duration-200 ${menuOpen ? "rotate-180" : ""}`}
            >
              <path d="M2 4 L5 7 L8 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          {menuOpen && (
            <div
              role="menu"
              className="absolute right-0 top-full mt-2 w-64 rounded-card border border-border-soft bg-surface-elevated shadow-lifted overflow-hidden animate-[fade-in_120ms_ease-out]"
            >
              <div className="px-4 py-4 border-b border-border-soft flex items-center gap-3">
                <AdminAvatar profile={profile} size="md" />
                <div className="min-w-0">
                  <div className="text-small font-semibold text-ivory truncate">{profile.name}</div>
                  <div className="text-caption text-ivory/55 truncate">{profile.email}</div>
                </div>
              </div>
              <div className="py-2">
                <div className="px-4 py-2 text-[10px] uppercase tracking-[0.22em] text-ivory/30">Sesión</div>
                <button
                  type="button"
                  onClick={onLogout}
                  className="w-full text-left px-4 py-2.5 text-small text-ivory/80 hover:text-ivory hover:bg-surface transition-colors flex items-center gap-3"
                >
                  <span className="w-5 text-center text-ivory/40">⎋</span>
                  <span>Cerrar sesión</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
