"use client";

import Link from "next/link";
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
 * Configuración de navegación del panel /admin, compartida por el sidebar de
 * escritorio (AdminSidebar) y el drawer móvil (AdminMobileNav) para que ambos
 * muestren siempre exactamente las mismas secciones.
 */

export type AdminNavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
  disabled?: boolean;
};

export const NAV_PRIMARY: AdminNavItem[] = [
  { label: "Dashboard",    href: "/admin/dashboard",    icon: LayoutDashboard },
  { label: "Herramientas", href: "/admin/herramientas", icon: Wrench },
  { label: "Finanzas",     href: "/admin/finanzas",     icon: DollarSign },
];

export const NAV_SECONDARY: AdminNavItem[] = [
  { label: "Bandeja",              href: "/admin/bandeja",       icon: Inbox },
  { label: "Alianzas & Inversión", href: "/admin/alianzas",      icon: Handshake },
  { label: "Documentos",           href: "/admin/documentos",    icon: FileText },
  { label: "Configuración",        href: "/admin/configuracion", icon: Settings },
];

const ICON_PROPS = { size: 18, strokeWidth: 1.5 } as const;

/**
 * Grupo de navegación reutilizable. `onNavigate` permite que el drawer móvil se
 * cierre al pulsar un enlace; en el sidebar de escritorio se omite.
 */
export function AdminNavGroup({
  label,
  items,
  pathname,
  onNavigate,
}: {
  label: string;
  items: AdminNavItem[];
  pathname: string;
  onNavigate?: () => void;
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
                onClick={onNavigate}
                className={cn(
                  "relative flex items-center gap-3 px-3 py-2.5 rounded-lg text-small transition-all duration-200",
                  active
                    ? "bg-gold/10 text-gold border border-gold/20 shadow-[inset_0_1px_0_rgba(216,194,156,0.08)]"
                    : "text-ivory/70 hover:text-ivory hover:bg-surface border border-transparent hover:border-border-soft"
                )}
              >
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
