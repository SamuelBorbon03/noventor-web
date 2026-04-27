"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import { type NoventorRole } from "@/lib/noventor-mock-data";

interface NavItem {
  id: string;
  href: string;
  label: string;
  /** Si se restringe por rol, solo usuarios con alguno de estos roles ven el item */
  requireRole?: NoventorRole[];
}

const NAV: NavItem[] = [
  { id: "home", href: "/portal", label: "Inicio" },
  { id: "identity", href: "/portal/identidad", label: "Identidad y licencias", requireRole: ["admin_org"] },
  { id: "contract", href: "/portal/contrato", label: "Contrato", requireRole: ["admin_org", "admin_finance"] },
  { id: "manager", href: "/portal/gestor", label: "Tu gestor" },
  { id: "ecosystem", href: "/portal/ecosistema", label: "Ecosistema Noventor" },
];

interface Props {
  roles: NoventorRole[];
}

export function PortalSidebar({ roles }: Props) {
  const pathname = usePathname();

  const visible = NAV.filter((n) => {
    if (!n.requireRole) return true;
    return n.requireRole.some((r) => roles.includes(r));
  });

  return (
    <aside className="hidden lg:block w-[240px] shrink-0 border-r border-border-soft min-h-[calc(100vh-4rem)] sticky top-16 self-start">
      <nav aria-label="Navegación del portal" className="p-4 pt-6">
        <p className="px-3 mb-3 text-caption uppercase tracking-[0.18em] text-ivory/40">
          Portal Empresarial
        </p>

        <ul className="space-y-0.5">
          {visible.map((item) => {
            const active = item.id === "home" ? pathname === "/portal" : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <li key={item.id}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center px-3 py-2 rounded-[6px] text-small transition-colors",
                    active
                      ? "bg-gold/10 text-gold border border-gold/25"
                      : "text-ivory/80 hover:text-gold hover:bg-gold/5 border border-transparent"
                  )}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="mt-8 pt-5 border-t border-border-soft px-3">
          <p className="text-caption uppercase tracking-[0.18em] text-ivory/35 mb-2">Contexto</p>
          <p className="text-caption text-ivory/50 leading-relaxed tracking-normal normal-case">
            Estás en el portal de tu organización. Las herramientas y opciones visibles dependen de tu rol y contrato con Noventor.
          </p>
        </div>
      </nav>
    </aside>
  );
}
