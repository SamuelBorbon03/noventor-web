"use client";

import { useState } from "react";
import { type NoventorSession } from "@/lib/noventor-auth";
import { IdentityUsers } from "./identity/IdentityUsers";
import { IdentityLicenses } from "./identity/IdentityLicenses";
import { IdentitySSO } from "./identity/IdentitySSO";
import { IdentityDomains } from "./identity/IdentityDomains";
import { cn } from "@/lib/cn";

interface Props { session: NoventorSession }

type TabId = "users" | "licenses" | "sso" | "domains";

const TABS: Array<{ id: TabId; label: string; sub: string }> = [
  { id: "users", label: "Usuarios", sub: "Miembros con acceso al portal" },
  { id: "licenses", label: "Licencias", sub: "Asignación por herramienta" },
  { id: "sso", label: "SSO", sub: "Integraciones de identidad" },
  { id: "domains", label: "Dominios permitidos", sub: "Correos autorizados" },
];

/**
 * Bloque 3 · Identidad y licencias (solo admin_org).
 * Patrón Microsoft 365 Admin Center: gestión centralizada del tenant.
 */
export function IdentityPanel({ session }: Props) {
  const [tab, setTab] = useState<TabId>("users");

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-h2 font-bold text-ivory leading-tight">Identidad y licencias</h1>
        <p className="mt-2 text-body text-ivory/65 tracking-normal normal-case max-w-[680px]">
          Gestiona qué personas de {session.organization.name} tienen acceso al portal, a qué herramientas están licenciadas, cómo se autentican y qué dominios se aceptan como corporativos.
        </p>
      </header>

      {/* Tabs horizontales */}
      <div className="border-b border-border-soft">
        <div
          className="flex gap-1 overflow-x-auto"
          role="tablist"
          aria-label="Secciones de identidad"
        >
          {TABS.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(t.id)}
                className={cn(
                  "relative px-4 py-3 text-small font-medium tracking-normal normal-case whitespace-nowrap transition-colors",
                  active ? "text-gold" : "text-ivory/70 hover:text-ivory"
                )}
              >
                {t.label}
                {active && <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-gold-gradient rounded-t-full" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Contenido */}
      <div className="pt-2">
        {tab === "users" && <IdentityUsers session={session} />}
        {tab === "licenses" && <IdentityLicenses session={session} />}
        {tab === "sso" && <IdentitySSO session={session} />}
        {tab === "domains" && <IdentityDomains session={session} />}
      </div>
    </div>
  );
}
