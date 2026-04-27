"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { cn } from "@/lib/cn";
import {
  CURRENCY,
  CURRENCY_LOCALE,
  financeSummary,
  invoiceHistory,
  openInvoices,
  upcomingDeadlines,
  type Invoice,
} from "@/lib/admin-seed";

function money(n: number) {
  return `${CURRENCY} ${n.toLocaleString(CURRENCY_LOCALE)}`;
}

function formatDate(iso: string) {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("es-ES", { day: "2-digit", month: "short", year: "numeric" });
}

const statusStyle: Record<Invoice["status"], { label: string; className: string }> = {
  pendiente: { label: "Pendiente", className: "bg-amber-400/10 text-amber-300 border-amber-400/25" },
  vencida:   { label: "Vencida",   className: "bg-rose-400/10 text-rose-300 border-rose-400/25" },
  enviada:   { label: "Enviada",   className: "bg-sky-400/10 text-sky-300 border-sky-400/25" },
};

export default function AdminFinanzasPage() {
  const [filterTool, setFilterTool] = useState<string>("all");
  const [filterTenant, setFilterTenant] = useState<string>("all");

  // Derivar listas únicas desde el seed (orden alfabético).
  const tools = useMemo(() => {
    const set = new Set<string>();
    openInvoices.forEach((i) => set.add(i.tool));
    invoiceHistory.forEach((i) => set.add(i.tool));
    upcomingDeadlines.forEach((d) => set.add(d.tool));
    return Array.from(set).sort();
  }, []);

  const tenants = useMemo(() => {
    const set = new Set<string>();
    openInvoices.forEach((i) => set.add(i.org));
    invoiceHistory.forEach((i) => set.add(i.org));
    upcomingDeadlines.forEach((d) => set.add(d.org));
    return Array.from(set).sort();
  }, []);

  const matches = (tool: string, org: string) =>
    (filterTool === "all" || tool === filterTool) &&
    (filterTenant === "all" || org === filterTenant);

  const filteredOpen = useMemo(
    () => openInvoices.filter((i) => matches(i.tool, i.org)),
    [filterTool, filterTenant]
  );
  const filteredHistory = useMemo(
    () => invoiceHistory.filter((i) => matches(i.tool, i.org)),
    [filterTool, filterTenant]
  );
  const filteredDeadlines = useMemo(
    () => upcomingDeadlines.filter((d) => matches(d.tool, d.org)),
    [filterTool, filterTenant]
  );

  const filtersActive = filterTool !== "all" || filterTenant !== "all";

  return (
    <AdminShell title="Finanzas">
      <div className="max-w-[1100px] space-y-8">
        {/* Intro */}
        <div>
          <div className="text-caption uppercase tracking-[0.22em] text-gold mb-2">
            Gestión · Tesorería
          </div>
          <h2 className="text-h2 font-bold text-ivory">Salud financiera del holding.</h2>
          <p className="mt-3 text-body text-ivory/60 leading-relaxed max-w-[620px]">
            Ingresos y egresos desglosados, facturación pendiente por cobrar y
            próximos vencimientos del mes en curso.
          </p>
        </div>

        {/* Resumen anual */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <SummaryCard label="Ingresos acumulados año" value={money(financeSummary.yearIncomeAccumulated)} hint="Ene → Abr 2026" tone="pos" />
          <SummaryCard label="Egresos (infra + ops)"   value={`− ${money(financeSummary.yearExpenses)}`} hint="Costos operativos" tone="neg" />
          <SummaryCard
            label="Margen neto"
            value={money(financeSummary.netMargin)}
            hint={`${financeSummary.marginPct.toFixed(1)}% de margen`}
            tone="pos"
            accent
          />
        </div>

        {/* Filtros globales */}
        <div className="rounded-card border border-border-soft bg-surface-elevated/50 px-5 py-4 flex flex-wrap gap-x-6 gap-y-3 items-center">
          <span className="text-caption uppercase tracking-[0.18em] text-ivory/45">Filtros:</span>
          <FilterSelect
            label="Herramienta"
            allLabel="Todas"
            options={tools}
            value={filterTool}
            onChange={setFilterTool}
          />
          <FilterSelect
            label="Tenant"
            allLabel="Todos"
            options={tenants}
            value={filterTenant}
            onChange={setFilterTenant}
          />
          {filtersActive && (
            <button
              type="button"
              onClick={() => {
                setFilterTool("all");
                setFilterTenant("all");
              }}
              className="ml-auto text-caption text-ivory/55 hover:text-gold transition-colors"
            >
              Limpiar filtros ×
            </button>
          )}
        </div>

        {/* Facturas por cobrar */}
        <Section title="Facturas por cobrar" subtitle="Pendientes de pago · ordenadas por vencimiento">
          {filteredOpen.length === 0 ? (
            <EmptyState />
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full text-small">
                  <thead>
                    <tr className="text-[10px] uppercase tracking-[0.18em] text-ivory/40">
                      <th className="text-left font-semibold px-4 py-3">Factura</th>
                      <th className="text-left font-semibold px-4 py-3">Organización</th>
                      <th className="text-left font-semibold px-4 py-3">Herramienta</th>
                      <th className="text-right font-semibold px-4 py-3">Monto</th>
                      <th className="text-left font-semibold px-4 py-3">Vence</th>
                      <th className="text-left font-semibold px-4 py-3">Estado</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-soft/50">
                    {filteredOpen.map((inv) => {
                      const st = statusStyle[inv.status];
                      return (
                        <tr key={inv.id} className="hover:bg-surface-elevated/40 transition-colors">
                          <td className="px-4 py-3 font-mono text-[12px] text-ivory/70">{inv.id}</td>
                          <td className="px-4 py-3 text-ivory">{inv.org}</td>
                          <td className="px-4 py-3 text-ivory/60">{inv.tool}</td>
                          <td className="px-4 py-3 text-right font-semibold text-ivory tabular-nums">{money(inv.amount)}</td>
                          <td className="px-4 py-3 text-ivory/60 whitespace-nowrap">{formatDate(inv.dueDate)}</td>
                          <td className="px-4 py-3">
                            <span className={cn("text-[10px] font-semibold px-2 py-0.5 rounded-pill border", st.className)}>
                              {st.label}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <div className="px-5 py-3 border-t border-border-soft/50 flex items-center justify-between text-caption text-ivory/55">
                <span>
                  {filteredOpen.length} factura{filteredOpen.length === 1 ? "" : "s"} abierta{filteredOpen.length === 1 ? "" : "s"}
                  {filtersActive && ` · de ${openInvoices.length} totales`}
                </span>
                <span className="font-semibold text-ivory/75 tabular-nums">
                  Total · {money(filteredOpen.reduce((s, i) => s + i.amount, 0))}
                </span>
              </div>
            </>
          )}
        </Section>

        {/* Historial */}
        <Section title="Historial de facturación" subtitle="Últimos 30 días · cerradas + en curso">
          {filteredHistory.length === 0 ? (
            <EmptyState />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-small">
                <thead>
                  <tr className="text-[10px] uppercase tracking-[0.18em] text-ivory/40">
                    <th className="text-left font-semibold px-4 py-3">Fecha</th>
                    <th className="text-left font-semibold px-4 py-3">Organización</th>
                    <th className="text-left font-semibold px-4 py-3">Herramienta</th>
                    <th className="text-left font-semibold px-4 py-3">Concepto</th>
                    <th className="text-right font-semibold px-4 py-3">Monto</th>
                    <th className="text-center font-semibold px-4 py-3">Pagada</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-soft/50">
                  {filteredHistory.map((inv) => (
                    <tr key={inv.id} className="hover:bg-surface-elevated/40 transition-colors">
                      <td className="px-4 py-3 text-ivory/60 whitespace-nowrap">{formatDate(inv.date)}</td>
                      <td className="px-4 py-3 text-ivory">{inv.org}</td>
                      <td className="px-4 py-3 text-ivory/60">{inv.tool}</td>
                      <td className="px-4 py-3 text-ivory/65">{inv.concept}</td>
                      <td className="px-4 py-3 text-right font-semibold text-ivory tabular-nums">{money(inv.amount)}</td>
                      <td className="px-4 py-3 text-center">
                        {inv.paid ? (
                          <span className="inline-flex items-center gap-1 text-emerald-300 font-semibold">
                            <span>✓</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-amber-300">
                            <span>○</span>
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Section>

        {/* Próximos vencimientos */}
        <Section title="Próximos vencimientos · 30 días" subtitle="Alertas automáticas según días restantes">
          {filteredDeadlines.length === 0 ? (
            <EmptyState />
          ) : (
            <ul className="divide-y divide-border-soft/50">
              {filteredDeadlines.map((d) => {
                const isOverdue = d.daysRemaining < 0;
                const isSoon = d.daysRemaining >= 0 && d.daysRemaining <= 7;
                return (
                  <li key={d.id} className="px-5 py-4 flex items-center justify-between gap-4 hover:bg-surface-elevated/40 transition-colors">
                    <div className="min-w-0">
                      <div className="text-small font-semibold text-ivory truncate">{d.org}</div>
                      <div className="text-caption text-ivory/50 truncate">{d.concept}</div>
                    </div>
                    <div className="flex items-center gap-5 flex-shrink-0">
                      <div className="text-right">
                        <div className="text-small font-semibold text-ivory tabular-nums">{money(d.amount)}</div>
                        <div
                          className={cn(
                            "text-caption font-medium",
                            isOverdue
                              ? "text-rose-300"
                              : isSoon
                              ? "text-amber-300"
                              : "text-ivory/55"
                          )}
                        >
                          {isOverdue
                            ? `Vencida hace ${Math.abs(d.daysRemaining)} días`
                            : `En ${d.daysRemaining} días`}
                        </div>
                      </div>
                      {(isOverdue || isSoon) && (
                        <span
                          className={cn(
                            "text-[10px] font-semibold px-2 py-1 rounded-pill border",
                            isOverdue
                              ? "bg-rose-400/10 text-rose-300 border-rose-400/25"
                              : "bg-amber-400/10 text-amber-300 border-amber-400/25"
                          )}
                        >
                          {isOverdue ? "Riesgo alto" : "Próxima"}
                        </span>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </Section>
      </div>
    </AdminShell>
  );
}

/* ---------- helpers ---------- */

function SummaryCard({
  label,
  value,
  hint,
  tone,
  accent = false,
}: {
  label: string;
  value: string;
  hint: string;
  tone: "pos" | "neg";
  accent?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative rounded-card border p-5 overflow-hidden",
        accent
          ? "border-gold/25 bg-surface-elevated"
          : "border-border-soft bg-surface-elevated/60"
      )}
    >
      {accent && <div className="absolute top-0 left-0 right-0 h-[2px] bg-gold-gradient" />}
      <div className="text-[10px] uppercase tracking-[0.22em] text-ivory/40 mb-2">{label}</div>
      <div
        className={cn(
          "text-h2 font-bold leading-none tabular-nums",
          tone === "pos" ? "text-ivory" : "text-rose-200/90"
        )}
      >
        {value}
      </div>
      <div className="mt-2 text-caption text-ivory/50">{hint}</div>
    </div>
  );
}

function Section({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-card border border-border-soft bg-surface-elevated/50 overflow-hidden">
      <div className="h-[1px] bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      <div className="px-5 py-4 border-b border-border-soft/60">
        <div className="text-h3 font-bold text-ivory leading-none">{title}</div>
        {subtitle && <div className="mt-1 text-caption text-ivory/50">{subtitle}</div>}
      </div>
      {children}
    </div>
  );
}

function FilterSelect({
  label,
  allLabel,
  options,
  value,
  onChange,
}: {
  label: string;
  /** Texto visible cuando el filtro está en "all" */
  allLabel: string;
  /** Lista de opciones reales (sin la opción "all") */
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  // Cierre al click afuera + Escape
  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const display = value === "all" ? allLabel : value;
  const isActive = value !== "all";

  return (
    <div className="flex items-center gap-2 flex-wrap" ref={ref}>
      <span className="text-caption text-ivory/55">{label}</span>
      <div className="relative">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-haspopup="listbox"
          aria-expanded={open}
          className={cn(
            "text-caption px-3 py-1.5 rounded-md border transition-colors flex items-center gap-2 min-w-[160px] justify-between",
            isActive
              ? "bg-gold/10 text-gold border-gold/30"
              : "bg-surface text-ivory/75 border-border-soft hover:text-ivory hover:border-border-strong"
          )}
        >
          <span className="truncate">{display}</span>
          <svg
            width="10"
            height="10"
            viewBox="0 0 10 10"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className={cn(
              "shrink-0 transition-transform duration-200 opacity-60",
              open && "rotate-180 opacity-100"
            )}
          >
            <polyline points="2.5,3.75 5,6.25 7.5,3.75" />
          </svg>
        </button>

        {open && (
          <div
            role="listbox"
            className="absolute left-0 top-[calc(100%+6px)] z-30 min-w-[220px] max-h-[280px] overflow-y-auto rounded-md border border-border-strong bg-surface-elevated shadow-[0_24px_60px_-12px_rgba(0,0,0,0.6),0_0_0_1px_rgba(216,194,156,0.06)] py-1"
          >
            <FilterOption
              label={allLabel}
              selected={value === "all"}
              onClick={() => {
                onChange("all");
                setOpen(false);
              }}
            />
            <div className="my-1 border-t border-border-soft/50" />
            {options.map((opt) => (
              <FilterOption
                key={opt}
                label={opt}
                selected={value === opt}
                onClick={() => {
                  onChange(opt);
                  setOpen(false);
                }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function FilterOption({
  label,
  selected,
  onClick,
}: {
  label: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      role="option"
      aria-selected={selected}
      onClick={onClick}
      className={cn(
        "w-full px-3 py-2 text-left text-small transition-colors flex items-center justify-between gap-3",
        selected
          ? "bg-gold/8 text-gold"
          : "text-ivory/75 hover:bg-surface-elevated/80 hover:text-ivory"
      )}
    >
      <span className="truncate">{label}</span>
      {selected && (
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="2,6.5 5,9 10,3.5" />
        </svg>
      )}
    </button>
  );
}

function EmptyState() {
  return (
    <div className="px-5 py-10 text-center text-caption text-ivory/40">
      Sin registros para los filtros aplicados.
    </div>
  );
}
