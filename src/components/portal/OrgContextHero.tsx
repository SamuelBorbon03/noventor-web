"use client";

import { type NoventorSession } from "@/lib/noventor-auth";
import { roleLabel } from "@/lib/noventor-mock-data";

interface OrgContextHeroProps {
  session: NoventorSession;
}

/**
 * Bloque 1 dentro del cuerpo del portal — hero de contexto organizacional.
 * Presenta al usuario saludado por nombre, el nombre completo de la
 * organización, el plan activo y la fecha de renovación. Refuerza desde
 * el primer vistazo el posicionamiento identity broker.
 */
export function OrgContextHero({ session }: OrgContextHeroProps) {
  const greeting = greetByTime();

  return (
    <section aria-label="Contexto de tu organización" className="relative overflow-hidden rounded-card border border-border-soft bg-surface-elevated">
      {/* Halo oro superior — firma visual Noventor */}
      <div className="absolute inset-x-0 top-0 h-[2px] bg-gold-gradient" />

      <div className="p-6 md:p-10">
        <p className="font-mono text-caption uppercase tracking-[0.22em] text-gold/80 mb-3">
          Portal Empresarial
        </p>

        <h1 className="text-h2 md:text-h1 font-bold text-ivory leading-tight mb-4">
          {greeting}, {session.user.name}.
        </h1>

        <p className="text-body-l text-ivory/75 max-w-[680px] leading-relaxed mb-6">
          Accedes al portal de <strong className="text-ivory">{session.organization.name}</strong>. Desde aquí abres las herramientas del ecosistema Noventor contratadas por tu organización y gestionas tu relación con nosotros.
        </p>

        {/* Meta del contrato — lectura rápida */}
        <div className="grid sm:grid-cols-3 gap-4 sm:gap-6 pt-6 border-t border-border-soft">
          <MetaField label="Tu rol" value={roleLabel(session.user.roles)} />
          <MetaField label="Plan activo" value={session.organization.plan} />
          <MetaField label="Renovación" value={session.organization.renewalDate} />
        </div>
      </div>
    </section>
  );
}

function MetaField({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-caption uppercase tracking-[0.16em] text-ivory/45 mb-1.5">{label}</p>
      <p className="text-small text-ivory font-medium tracking-normal normal-case">{value}</p>
    </div>
  );
}

function greetByTime(): string {
  const h = new Date().getHours();
  if (h < 12) return "Buenos días";
  if (h < 19) return "Buenas tardes";
  return "Buenas noches";
}
