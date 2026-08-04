"use client";

import { useState, useMemo } from "react";
import { cn } from "@/lib/cn";
import type { Lead } from "@/lib/db";

const MOTIVO_LABEL: Record<string, string> = {
  aulentra: "Aulentra",
  partnership: "Alianza",
  inversion: "Inversión",
  prensa: "Prensa",
  otro: "Otro",
};
const MOTIVO_STYLE: Record<string, string> = {
  aulentra: "bg-indigo-400/10 text-indigo-300 border-indigo-400/25",
  partnership: "bg-emerald-400/10 text-emerald-300 border-emerald-400/25",
  inversion: "bg-amber-400/10 text-amber-300 border-amber-400/25",
  prensa: "bg-sky-400/10 text-sky-300 border-sky-400/25",
  otro: "bg-ivory/5 text-ivory/60 border-ivory/10",
};
const STATUS_LABEL: Record<string, string> = {
  nuevo: "Nuevo",
  respondido: "Respondido",
  seguimiento: "En seguimiento",
  cerrado: "Cerrado",
};
const STATUS_STYLE: Record<string, string> = {
  nuevo: "bg-rose-400/10 text-rose-300 border-rose-400/25",
  respondido: "bg-emerald-400/10 text-emerald-300 border-emerald-400/25",
  seguimiento: "bg-amber-400/10 text-amber-300 border-amber-400/25",
  cerrado: "bg-ivory/5 text-ivory/45 border-ivory/10",
};
const FALLBACK_STYLE = "bg-ivory/5 text-ivory/60 border-ivory/10";

const motivoLabel = (m: string | null) => (m && MOTIVO_LABEL[m]) || "General";
const motivoStyle = (m: string | null) => (m && MOTIVO_STYLE[m]) || FALLBACK_STYLE;
const statusLabel = (s: string) => STATUS_LABEL[s] || s;
const statusStyle = (s: string) => STATUS_STYLE[s] || FALLBACK_STYLE;

function formatDateTime(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString("es-ES", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

/**
 * Presentación de la Bandeja. Recibe los mensajes ya cargados desde el servidor
 * (no importa datos por su cuenta) y maneja filtros/selección en el cliente.
 */
export function BandejaClient({ leads }: { leads: Lead[] }) {
  const [filterMotivo, setFilterMotivo] = useState<string>("all");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const filtered = useMemo(() => {
    return leads.filter((l) => {
      if (filterMotivo !== "all" && (l.motivo ?? "") !== filterMotivo) return false;
      if (filterStatus !== "all" && l.status !== filterStatus) return false;
      return true;
    });
  }, [leads, filterMotivo, filterStatus]);

  const selected =
    selectedId != null ? leads.find((l) => l.id === selectedId) ?? null : filtered[0] ?? null;

  return (
    <div className="max-w-[1100px] space-y-6">
      {/* Intro */}
      <div>
        <div className="text-caption uppercase tracking-[0.22em] text-gold mb-2">Leads · /contacto</div>
        <h2 className="text-h2 font-bold text-ivory">Bandeja de entrada.</h2>
        <p className="mt-3 text-body text-ivory/60 leading-relaxed max-w-[640px]">
          Mensajes recibidos desde el formulario de la web. {leads.length} en total.
        </p>
      </div>

      {/* Filtros */}
      <div className="rounded-card border border-border-soft bg-surface-elevated/50 px-5 py-4 flex flex-wrap gap-3 items-center">
        <span className="text-caption uppercase tracking-[0.18em] text-ivory/45">Filtros:</span>
        <FilterGroup
          label="Motivo"
          options={[
            { value: "all", label: "Todos" },
            { value: "aulentra", label: "Aulentra" },
            { value: "partnership", label: "Alianza" },
            { value: "inversion", label: "Inversión" },
            { value: "prensa", label: "Prensa" },
            { value: "otro", label: "Otro" },
          ]}
          value={filterMotivo}
          onChange={setFilterMotivo}
        />
        <FilterGroup
          label="Estado"
          options={[
            { value: "all", label: "Todos" },
            { value: "nuevo", label: "Nuevo" },
            { value: "seguimiento", label: "Seguimiento" },
            { value: "respondido", label: "Respondido" },
            { value: "cerrado", label: "Cerrado" },
          ]}
          value={filterStatus}
          onChange={setFilterStatus}
        />
      </div>

      {/* Grid: lista + detalle */}
      <div className="grid grid-cols-1 md:grid-cols-[300px_1fr] lg:grid-cols-[360px_1fr] gap-4">
        {/* Lista */}
        <div className="rounded-card border border-border-soft bg-surface-elevated/40 overflow-hidden">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
          <ul className="divide-y divide-border-soft/50 max-h-[560px] overflow-y-auto">
            {filtered.length === 0 && (
              <li className="px-5 py-10 text-center text-caption text-ivory/40 leading-relaxed">
                {leads.length === 0
                  ? "Aún no hay mensajes. Cuando alguien escriba por la web, aparecerá aquí."
                  : "Sin mensajes con estos filtros."}
              </li>
            )}
            {filtered.map((l) => {
              const isSelected = selected?.id === l.id;
              return (
                <li key={l.id}>
                  <button
                    onClick={() => setSelectedId(l.id)}
                    className={cn(
                      "w-full text-left px-4 py-3 transition-colors",
                      isSelected ? "bg-gold/5" : "hover:bg-surface-elevated/60",
                    )}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className={cn("text-[9px] font-semibold px-2 py-0.5 rounded-pill border", motivoStyle(l.motivo))}>
                        {motivoLabel(l.motivo)}
                      </span>
                      <span className="text-caption text-ivory/40">{formatDateTime(l.received_at)}</span>
                    </div>
                    <div className="text-small font-semibold text-ivory leading-snug truncate">{l.name}</div>
                    <div className="text-caption text-ivory/55 truncate">{l.organization || "—"}</div>
                    <div className="mt-1.5 text-caption text-ivory/45 line-clamp-2 leading-snug">{l.message}</div>
                    <div className="mt-2">
                      <span className={cn("text-[9px] font-semibold px-1.5 py-0.5 rounded border", statusStyle(l.status))}>
                        {statusLabel(l.status)}
                      </span>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Detalle */}
        <div className="rounded-card border border-border-soft bg-surface-elevated/40 overflow-hidden">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
          {selected ? (
            <div className="px-6 py-5">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <div className="text-caption uppercase tracking-[0.18em] text-ivory/40">#{selected.id}</div>
                  <div className="mt-1 text-h3 font-bold text-ivory">{selected.name}</div>
                  <div className="text-small text-ivory/60">{selected.organization || "—"}</div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <span className={cn("text-[10px] font-semibold px-2 py-0.5 rounded-pill border", motivoStyle(selected.motivo))}>
                    {motivoLabel(selected.motivo)}
                  </span>
                  <span className={cn("text-[10px] font-semibold px-2 py-0.5 rounded-pill border", statusStyle(selected.status))}>
                    {statusLabel(selected.status)}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-border-soft/50">
                <DetailField label="Correo" value={selected.email} mono />
                <DetailField label="Recibido" value={formatDateTime(selected.received_at)} />
              </div>

              <div className="mt-5">
                <div className="text-[10px] uppercase tracking-[0.22em] text-ivory/40 mb-2">Mensaje</div>
                <p className="text-body text-ivory/80 leading-relaxed whitespace-pre-wrap">{selected.message}</p>
              </div>

              <div className="mt-6 pt-5 border-t border-border-soft/50">
                <a
                  href={`mailto:${selected.email}?subject=${encodeURIComponent("Respuesta de Noventor")}`}
                  className="inline-flex px-4 py-2 rounded-md bg-gold text-obsidian font-semibold text-small hover:bg-gold-deep transition-colors"
                >
                  Responder por correo
                </a>
              </div>
            </div>
          ) : (
            <div className="px-6 py-20 text-center text-ivory/40">
              <div className="text-caption uppercase tracking-[0.18em] mb-2">Selecciona un mensaje</div>
              <div className="text-small">El detalle se abrirá en este panel.</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------- helpers ---------- */

function FilterGroup({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      <span className="text-caption text-ivory/55">{label}</span>
      <div className="flex gap-1">
        {options.map((opt) => {
          const active = opt.value === value;
          return (
            <button
              key={opt.value}
              onClick={() => onChange(opt.value)}
              className={cn(
                "text-caption px-2.5 py-1 rounded-md border transition-colors",
                active
                  ? "bg-gold/10 text-gold border-gold/30"
                  : "bg-surface text-ivory/55 border-border-soft hover:text-ivory hover:border-border-strong",
              )}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function DetailField({ label, value, mono = false }: { label: string; value: string; mono?: boolean }) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-[0.22em] text-ivory/40 mb-1">{label}</div>
      <div className={cn("text-small text-ivory", mono && "font-mono text-[12.5px]")}>{value}</div>
    </div>
  );
}
