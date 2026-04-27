"use client";

import { type NoventorSession } from "@/lib/noventor-auth";
import { type OrganizationTool, type NoventorRole } from "@/lib/noventor-mock-data";
import { cn } from "@/lib/cn";

interface ToolLauncherProps {
  session: NoventorSession;
}

/**
 * Bloque 2 — Launcher de herramientas del ecosistema Noventor.
 * Muestra las apps contratadas por la organización con acceso directo (SSO mock)
 * + slots "Próximamente" para anticipar el ecosistema futuro sin crear promesas.
 */
export function ToolLauncher({ session }: ToolLauncherProps) {
  const isAdminOrg = session.user.roles.includes("admin_org");

  return (
    <section aria-label="Tus herramientas" className="space-y-6">
      <header className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-h3 font-semibold text-ivory leading-tight">Tus herramientas</h2>
          <p className="mt-1 text-small text-ivory/60 tracking-normal normal-case">
            Apps del ecosistema Noventor contratadas por tu organización.
          </p>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {session.organization.tools.map((tool) => (
          <ToolCard key={tool.id} tool={tool} userRoles={session.user.roles} isAdminOrg={isAdminOrg} />
        ))}

        {/* Slot "Próximamente" — ancla para el ecosistema multi-herramienta */}
        <ComingSoonCard />
      </div>
    </section>
  );
}

interface ToolCardProps {
  tool: OrganizationTool;
  userRoles: NoventorRole[];
  isAdminOrg: boolean;
}

function ToolCard({ tool, isAdminOrg }: ToolCardProps) {
  const hasLicense = true; // Fase 1: todos los users licenciados ven su org → licencia activa
  const handleOpen = () => {
    // Fase 1: abre en nueva pestaña. Fase 5: SSO real.
    window.open(tool.openUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <article
      className={cn(
        "group relative rounded-card border bg-surface-elevated overflow-hidden transition-[border-color,transform]",
        "border-border-soft hover:border-gold/30"
      )}
    >
      {/* Halo oro superior, sutil */}
      <div className="h-[2px] bg-gold-gradient opacity-60 group-hover:opacity-100 transition-opacity" />

      <div className="p-6 flex flex-col h-full">
        {/* Cabecera: logo + badge de acciones pendientes */}
        <div className="flex items-start justify-between gap-3 mb-5">
          <div className="w-12 h-12 rounded-[8px] bg-obsidian border border-gold/30 flex items-center justify-center shrink-0">
            <AulentraMark />
          </div>
          {tool.pendingActions > 0 && (
            <span
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-pill bg-gold/10 text-gold text-caption font-semibold tracking-normal normal-case border border-gold/25"
              title={`${tool.pendingActions} ${tool.pendingActions === 1 ? "acción pendiente" : "acciones pendientes"}`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-gold" />
              {tool.pendingActions} {tool.pendingActions === 1 ? "acción" : "acciones"}
            </span>
          )}
        </div>

        {/* Nombre + tagline */}
        <h3 className="text-h3 font-semibold text-ivory leading-tight mb-1">{tool.name}</h3>
        <p className="text-small text-ivory/60 tracking-normal normal-case mb-5">{tool.tagline}</p>

        {/* Estado de licencia — para admin muestra uso global; para user, solo su estado */}
        <div className="mb-5 pb-5 border-b border-border-soft">
          {isAdminOrg ? (
            <LicenseMeter used={tool.licensesUsed} total={tool.licensesTotal} />
          ) : (
            <div className="flex items-center gap-2">
              <span className={cn(
                "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-pill text-caption font-medium tracking-normal normal-case border",
                hasLicense
                  ? "bg-gold/5 text-gold border-gold/25"
                  : "bg-surface text-ivory/50 border-border-strong/40"
              )}>
                <span className={cn("w-1.5 h-1.5 rounded-full", hasLicense ? "bg-gold" : "bg-ivory/40")} />
                {hasLicense ? "Licencia activa" : "Sin licencia asignada"}
              </span>
            </div>
          )}
        </div>

        {/* CTA principal */}
        <button
          type="button"
          onClick={handleOpen}
          disabled={!hasLicense}
          className={cn(
            "mt-auto w-full inline-flex items-center justify-between px-4 py-3 rounded-[6px] font-semibold text-small tracking-wide transition",
            hasLicense
              ? "bg-gold-gradient text-obsidian hover:brightness-105"
              : "bg-surface text-ivory/40 border border-border-strong/40 cursor-not-allowed"
          )}
        >
          <span>Abrir {tool.name}</span>
          <span aria-hidden className="transition-transform group-hover:translate-x-1">↗</span>
        </button>
      </div>
    </article>
  );
}

function LicenseMeter({ used, total }: { used: number; total: number }) {
  const pct = Math.min(100, Math.round((used / total) * 100));
  return (
    <div>
      <div className="flex items-baseline justify-between mb-2">
        <span className="text-caption uppercase tracking-[0.16em] text-ivory/45">Licencias</span>
        <span className="text-small text-ivory font-medium tracking-normal normal-case">
          <strong className="text-ivory">{used}</strong>
          <span className="text-ivory/45"> / {total}</span>
        </span>
      </div>
      <div className="w-full h-1.5 rounded-pill bg-obsidian/60 overflow-hidden border border-border-soft">
        <div
          className="h-full bg-gold-gradient transition-[width] duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

function ComingSoonCard() {
  return (
    <article className="rounded-card border border-dashed border-border-strong/50 bg-obsidian/40 p-6 flex flex-col items-start justify-center min-h-[280px]">
      <p className="font-mono text-caption uppercase tracking-[0.22em] text-ivory/35 mb-2">
        Próximamente
      </p>
      <p className="text-body text-ivory/55 leading-relaxed tracking-normal normal-case max-w-[240px]">
        Nuevas herramientas del ecosistema Noventor llegarán cuando la investigación lo justifique.
      </p>
    </article>
  );
}

/* ------------------------------------------------------------------
   Marca de Aulentra como símbolo inline (SVG). Reutilizamos el trazo
   canónico del isotipo para que la card lo represente sin depender
   de un PNG externo. Color: oro suave contra el chip obsidian.
   ------------------------------------------------------------------ */
function AulentraMark() {
  return (
    <svg width="28" height="28" viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="aulentraMarkGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#E5CE9F" />
          <stop offset="60%" stopColor="#D8C29C" />
          <stop offset="100%" stopColor="#B89D70" />
        </linearGradient>
      </defs>
      <path
        d="M10 80C 30 80, 40 20, 50 20C 60 20, 70 80, 90 80"
        stroke="url(#aulentraMarkGradient)"
        strokeWidth="10"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="50" cy="55" r="12" fill="url(#aulentraMarkGradient)" fillOpacity="0.85" />
    </svg>
  );
}
