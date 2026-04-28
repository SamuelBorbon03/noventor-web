"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Wrench,
  DollarSign,
  Inbox,
  Handshake,
  FileText,
  Settings,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/cn";

/**
 * AdminSidebar — navegación lateral del panel.
 *
 * Las 7 secciones definidas en el wireframe. Las 3 primeras (Dashboard,
 * Herramientas, Finanzas) son scope v1; las 4 restantes se dejan listadas
 * pero marcadas como "próximamente" visualmente (opacity + tooltip).
 *
 * Sprint B-2 · 2026-04-27 — sustitución de glifos unicode por lucide-react
 * (size 18, strokeWidth 1.5, color heredado del wrapper).
 */

type AdminNavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
  disabled?: boolean;
};

const NAV_PRIMARY: AdminNavItem[] = [
  { label: "Dashboard",    href: "/admin/dashboard",   icon: LayoutDashboard },
  { label: "Herramientas", href: "/admin/herramientas", icon: Wrench },
  { label: "Finanzas",     href: "/admin/finanzas",     icon: DollarSign },
];

const NAV_SECONDARY: AdminNavItem[] = [
  { label: "Bandeja",              href: "/admin/bandeja",       icon: Inbox },
  { label: "Alianzas & Inversión", href: "/admin/alianzas",      icon: Handshake },
  { label: "Documentos",           href: "/admin/documentos",    icon: FileText },
  { label: "Configuración",        href: "/admin/configuracion", icon: Settings },
];

const ICON_PROPS = { size: 18, strokeWidth: 1.5 } as const;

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
        <NavGroup label="Operación" items={NAV_PRIMARY} pathname={pathname} />
        <NavGroup label="Gestión" items={NAV_SECONDARY} pathname={pathname} />
      </nav>

      {/* Footer del sidebar */}
      <div className="px-6 py-5 border-t border-border-soft/80">
        <div className="text-[10px] uppercase tracking-[0.2em] text-ivory/35 mb-1">Versión</div>
        <div className="text-caption text-ivory/55">Panel v0.1 · Mock local</div>
      </div>
    </aside>
  );
}

function NavGroup({
  label,
  items,
  pathname,
}: {
  label: string;
  items: AdminNavItem[];
  pathname: string;
}) {
  return (
    <div>
      <div className="px-3 mb-3 text-[10px] uppercase tracking-[0.22em] text-ivory/30 font-semibold">
        {label}
      </div>
      <ul className="space-y-1">
        {items.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
          if (item.disabled) {
            return (
              <li key={item.href}>
                <div
                  className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-small text-ivory/35 cursor-not-allowed"
                  title="Próximamente"
                >
                  <span className="flex items-center gap-3">
                    <span className="w-5 inline-flex justify-center text-ivory/25">
                      <Icon {...ICON_PROPS} />
                    </span>
                    <span>{item.label}</span>
                  </span>
                  <span className="text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-surface-hover text-ivory/30 border border-border-soft">
                    pronto
                  </span>
                </div>
              </li>
            );
          }
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className={cn(
                  "relative flex items-center gap-3 px-3 py-2.5 rounded-lg text-small transition-all duration-200",
                  active
                    ? "bg-gold/10 text-gold border border-gold/20 shadow-[inset_0_1px_0_rgba(216,194,156,0.08)]"
                    : "text-ivory/70 hover:text-ivory hover:bg-surface border border-transparent hover:border-border-soft"
                )}
              >
                {/* indicador activo */}
                {active && (
                  <span className="absolute left-0 top-2 bottom-2 w-[2px] rounded-r-full bg-gold" />
                )}
                <span
                  className={cn(
                    "w-5 inline-flex justify-center",
                    active ? "text-gold" : "text-ivory/40"
                  )}
                >
                  <Icon {...ICON_PROPS} />
                </span>
                <span className="font-medium">{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
