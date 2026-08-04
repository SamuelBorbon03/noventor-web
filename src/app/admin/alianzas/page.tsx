"use client";

import { AdminShell } from "@/components/admin/AdminShell";
import { cn } from "@/lib/cn";
import { strategicContacts, type PipelineStage, type StrategicType } from "@/lib/admin-seed";

const typeLabel: Record<StrategicType, string> = {
  alianza: "Alianza",
  inversion: "Inversión",
  prensa: "Prensa",
};

const typeStyle: Record<StrategicType, string> = {
  alianza: "bg-emerald-400/10 text-emerald-300 border-emerald-400/25",
  inversion: "bg-amber-400/10 text-amber-300 border-amber-400/25",
  prensa: "bg-sky-400/10 text-sky-300 border-sky-400/25",
};

const stageLabel: Record<PipelineStage, string> = {
  descubrimiento: "Descubrimiento",
  conversacion: "Conversación",
  propuesta: "Propuesta",
  cerrada: "Cerrada",
  pausada: "Pausada",
};

const stageTone: Record<PipelineStage, string> = {
  descubrimiento: "bg-ivory/8 text-ivory/70 border-ivory/15",
  conversacion: "bg-indigo-400/10 text-indigo-300 border-indigo-400/25",
  propuesta: "bg-gold/15 text-gold border-gold/30",
  cerrada: "bg-emerald-400/10 text-emerald-300 border-emerald-400/25",
  pausada: "bg-rose-400/10 text-rose-300 border-rose-400/25",
};

const stagesOrder: PipelineStage[] = ["descubrimiento", "conversacion", "propuesta", "cerrada", "pausada"];

export default function AdminAlianzasPage() {
  const grouped = stagesOrder.map((stage) => ({
    stage,
    items: strategicContacts.filter((c) => c.stage === stage),
  }));

  return (
    <AdminShell title="Alianzas & Inversión">
      <div className="max-w-[1200px] space-y-8">
        {/* Intro */}
        <div>
          <div className="text-caption uppercase tracking-[0.22em] text-gold mb-2">Pipeline estratégico</div>
          <h2 className="text-h2 font-bold text-ivory">Conversaciones que importan.</h2>
          <p className="mt-3 text-body text-ivory/60 leading-relaxed max-w-[640px]">
            Contactos estratégicos organizados por etapa del pipeline. Alianzas institucionales,
            conversaciones de inversión y relaciones de prensa.
          </p>
        </div>

        {/* Contadores por tipo */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <CountCard
            type="alianza"
            label="Alianzas activas"
            count={strategicContacts.filter((c) => c.type === "alianza" && c.stage !== "cerrada" && c.stage !== "pausada").length}
          />
          <CountCard
            type="inversion"
            label="Conversaciones inversión"
            count={strategicContacts.filter((c) => c.type === "inversion" && c.stage !== "cerrada").length}
          />
          <CountCard
            type="prensa"
            label="Relaciones prensa"
            count={strategicContacts.filter((c) => c.type === "prensa").length}
          />
        </div>

        {/* Estado vacío — sin contactos estratégicos */}
        {strategicContacts.length === 0 && (
          <div className="rounded-card border border-border-soft bg-surface-elevated/30 px-6 py-16 flex flex-col items-center text-center">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-gold/25 bg-gold/5">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-gold"
                aria-hidden="true"
              >
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            </div>
            <h3 className="text-h3 font-bold text-ivory">Aún no hay contactos estratégicos</h3>
            <p className="mt-2 max-w-[420px] text-small text-ivory/55 leading-relaxed">
              Aparecerán aquí, organizados por etapa del pipeline, cuando registres el primero.
            </p>
          </div>
        )}

        {/* Pipeline por etapa */}
        {grouped.map(({ stage, items }) =>
          items.length === 0 ? null : (
            <div key={stage}>
              <div className="flex items-center gap-3 mb-3">
                <span className={cn("text-[10px] font-semibold uppercase tracking-[0.22em] px-2.5 py-1 rounded-pill border", stageTone[stage])}>
                  {stageLabel[stage]}
                </span>
                <span className="text-caption text-ivory/40">{items.length} {items.length === 1 ? "contacto" : "contactos"}</span>
                <div className="flex-1 h-px bg-gradient-to-r from-gold/20 to-transparent" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {items.map((c) => (
                  <div
                    key={c.id}
                    className="rounded-card border border-border-soft bg-surface-elevated/50 px-5 py-5 hover:border-gold/25 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div>
                        <div className="text-caption uppercase tracking-[0.18em] text-ivory/40">{c.id}</div>
                        <div className="mt-1 text-h3 font-bold text-ivory leading-tight">{c.name}</div>
                        <div className="text-small text-ivory/55">{c.role} · {c.organization}</div>
                      </div>
                      <span className={cn("text-[10px] font-semibold px-2 py-0.5 rounded-pill border whitespace-nowrap", typeStyle[c.type])}>
                        {typeLabel[c.type]}
                      </span>
                    </div>

                    <p className="text-small text-ivory/70 leading-relaxed">{c.notes}</p>

                    <div className="mt-4 pt-3 border-t border-border-soft/60 flex items-center justify-between">
                      <span className="text-caption text-ivory/40">Última interacción · {c.lastInteraction}</span>
                      <button className="text-caption text-gold hover:text-gold-deep transition-colors">
                        Abrir conversación →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )
        )}

        <div className="rounded-card border border-border-soft bg-surface-elevated/30 px-5 py-4 text-caption text-ivory/50 leading-relaxed">
          El botón <em>Abrir conversación</em> quedará enlazado al módulo de CRM ligero cuando se habilite el backend.
          Por ahora la información vive como vista de lectura.
        </div>
      </div>
    </AdminShell>
  );
}

function CountCard({ type, label, count }: { type: StrategicType; label: string; count: number }) {
  return (
    <div className="rounded-card border border-border-soft bg-surface-elevated/60 overflow-hidden">
      <div className={cn("h-[2px]", type === "alianza" ? "bg-emerald-400" : type === "inversion" ? "bg-amber-400" : "bg-sky-400")} />
      <div className="px-5 py-4">
        <div className="text-[10px] uppercase tracking-[0.22em] text-ivory/40 mb-1.5">{label}</div>
        <div className="flex items-baseline gap-3">
          <span className="text-h2 font-bold text-ivory leading-none">{count}</span>
          <span className={cn("text-[10px] font-semibold px-2 py-0.5 rounded-pill border", typeStyle[type])}>
            {typeLabel[type]}
          </span>
        </div>
      </div>
    </div>
  );
}
