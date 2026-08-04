"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/cn";
import type { Ingreso } from "@/lib/db";

function money(n: number) {
  return `$ ${n.toLocaleString("es-CO")}`;
}
function formatDate(iso: string) {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("es-ES", { day: "2-digit", month: "short", year: "numeric" });
}

const FIELD =
  "w-full rounded-[6px] bg-surface border border-border-strong text-ivory text-small px-3.5 py-2.5 placeholder:text-ivory/25 focus:outline-none focus:border-gold/40 transition-colors";
const LABEL = "block text-caption uppercase tracking-[0.14em] text-ivory/55 mb-1.5";

export function FinanzasClient({ ingresos }: { ingresos: Ingreso[] }) {
  const router = useRouter();
  const [showForm, setShowForm] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    cliente: "",
    concepto: "",
    monto: "",
    fecha: "",
    estado: "pendiente",
  });

  const total = ingresos.reduce((s, i) => s + i.monto, 0);
  const cobrado = ingresos.filter((i) => i.estado === "pagada").reduce((s, i) => s + i.monto, 0);
  const pendiente = total - cobrado;

  const montoNum = Math.round(Number(form.monto.replace(/[^\d]/g, "")));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!form.cliente.trim() || !form.concepto.trim() || !form.fecha || !montoNum || montoNum <= 0) {
      setError("Completa cliente, concepto, monto (mayor a 0) y fecha.");
      return;
    }
    setBusy(true);
    try {
      const res = await fetch("/api/admin/ingresos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cliente: form.cliente.trim(),
          concepto: form.concepto.trim(),
          monto: montoNum,
          fecha: form.fecha,
          estado: form.estado,
        }),
      });
      if (!res.ok) {
        setError("No se pudo guardar. Intenta de nuevo.");
        setBusy(false);
        return;
      }
      setForm({ cliente: "", concepto: "", monto: "", fecha: "", estado: "pendiente" });
      setShowForm(false);
      setBusy(false);
      router.refresh();
    } catch {
      setError("No se pudo guardar. Revisa tu conexión.");
      setBusy(false);
    }
  };

  const marcarPagada = async (id: number) => {
    await fetch("/api/admin/ingresos", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    router.refresh();
  };

  return (
    <div className="max-w-[1100px] space-y-8">
      {/* Intro */}
      <div>
        <div className="text-caption uppercase tracking-[0.22em] text-gold mb-2">Gestión · Tesorería</div>
        <h2 className="text-h2 font-bold text-ivory">Finanzas del holding.</h2>
        <p className="mt-3 text-body text-ivory/60 leading-relaxed max-w-[620px]">
          Tus ingresos por suscripciones de Aulentra, y el volumen de matrículas que mueve la
          plataforma.
        </p>
      </div>

      {/* ════════ SECCIÓN A · MIS INGRESOS ════════ */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="h-5 w-1 rounded-full bg-gold-gradient" />
          <h3 className="text-h3 font-bold text-ivory">Mis ingresos · Suscripciones</h3>
        </div>

        {/* Resumen */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <SummaryCard label="Total facturado" value={`${money(total)} COP`} hint={`${ingresos.length} ingreso${ingresos.length === 1 ? "" : "s"}`} accent />
          <SummaryCard label="Cobrado" value={`${money(cobrado)} COP`} hint="Pagos confirmados" tone="pos" />
          <SummaryCard label="Pendiente por cobrar" value={`${money(pendiente)} COP`} hint="Aún sin pagar" tone={pendiente > 0 ? "warn" : "pos"} />
        </div>

        {/* Acción + formulario */}
        <div className="rounded-card border border-border-soft bg-surface-elevated/50 overflow-hidden">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
          <div className="px-5 py-4 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="text-h3 font-bold text-ivory leading-none">Ingresos registrados</div>
              <div className="mt-1 text-caption text-ivory/50">Suscripciones que pagan las instituciones por usar Aulentra</div>
            </div>
            <button
              type="button"
              onClick={() => { setShowForm((v) => !v); setError(""); }}
              className="w-full sm:w-auto flex-shrink-0 px-4 py-2 rounded-md bg-gold text-obsidian font-semibold text-small hover:bg-gold-deep transition-colors"
            >
              {showForm ? "Cancelar" : "+ Registrar ingreso"}
            </button>
          </div>

          {showForm && (
            <form onSubmit={submit} className="px-5 py-5 border-t border-border-soft/60 bg-surface/40 space-y-4 animate-[fade-in_150ms_ease-out]">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={LABEL}>Cliente / Institución</label>
                  <input type="text" value={form.cliente} onChange={(e) => setForm((f) => ({ ...f, cliente: e.target.value }))} placeholder="Colegio San José" className={FIELD} />
                </div>
                <div>
                  <label className={LABEL}>Concepto</label>
                  <input type="text" value={form.concepto} onChange={(e) => setForm((f) => ({ ...f, concepto: e.target.value }))} placeholder="Suscripción Aulentra · mensual" className={FIELD} />
                </div>
                <div>
                  <label className={LABEL}>Monto (COP)</label>
                  <input type="text" inputMode="numeric" value={form.monto} onChange={(e) => setForm((f) => ({ ...f, monto: e.target.value }))} placeholder="500000" className={FIELD} />
                  {montoNum > 0 && <div className="mt-1 text-caption text-gold/70">{money(montoNum)} COP</div>}
                </div>
                <div>
                  <label className={LABEL}>Fecha</label>
                  <input type="date" value={form.fecha} onChange={(e) => setForm((f) => ({ ...f, fecha: e.target.value }))} className={FIELD} />
                </div>
                <div>
                  <label className={LABEL}>Estado</label>
                  <select value={form.estado} onChange={(e) => setForm((f) => ({ ...f, estado: e.target.value }))} className={FIELD}>
                    <option value="pendiente">Pendiente de cobro</option>
                    <option value="pagada">Ya pagada</option>
                  </select>
                </div>
              </div>
              {error && <p className="text-[12px] text-rose-300/90">{error}</p>}
              <div className="flex justify-end">
                <button type="submit" disabled={busy} className="px-5 py-2.5 rounded-md bg-gold text-obsidian font-semibold text-small hover:bg-gold-deep disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
                  {busy ? "Guardando…" : "Guardar ingreso"}
                </button>
              </div>
            </form>
          )}

          {/* Tabla de ingresos */}
          {ingresos.length === 0 ? (
            <div className="px-5 py-12 flex flex-col items-center text-center border-t border-border-soft/60">
              <div className="mb-3 h-1.5 w-1.5 rounded-full bg-gold/40" />
              <p className="text-caption text-ivory/45 max-w-[360px] leading-relaxed">
                Aún no has registrado ingresos. Usa «Registrar ingreso» para añadir la primera suscripción.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto border-t border-border-soft/60">
              <table className="w-full min-w-[640px] text-small">
                <thead>
                  <tr className="text-[10px] uppercase tracking-[0.18em] text-ivory/40">
                    <th className="text-left font-semibold px-4 py-3">Fecha</th>
                    <th className="text-left font-semibold px-4 py-3">Cliente</th>
                    <th className="text-left font-semibold px-4 py-3">Concepto</th>
                    <th className="text-right font-semibold px-4 py-3">Monto</th>
                    <th className="text-left font-semibold px-4 py-3">Estado</th>
                    <th className="text-right font-semibold px-4 py-3"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-soft/50">
                  {ingresos.map((i) => (
                    <tr key={i.id} className="hover:bg-surface-elevated/40 transition-colors">
                      <td className="px-4 py-3 text-ivory/60 whitespace-nowrap">{formatDate(i.fecha)}</td>
                      <td className="px-4 py-3 text-ivory">{i.cliente}</td>
                      <td className="px-4 py-3 text-ivory/65">{i.concepto}</td>
                      <td className="px-4 py-3 text-right font-semibold text-ivory tabular-nums whitespace-nowrap">{money(i.monto)}</td>
                      <td className="px-4 py-3">
                        <span className={cn("text-[10px] font-semibold px-2 py-0.5 rounded-pill border", i.estado === "pagada" ? "bg-emerald-400/10 text-emerald-300 border-emerald-400/25" : "bg-amber-400/10 text-amber-300 border-amber-400/25")}>
                          {i.estado === "pagada" ? "Pagada" : "Pendiente"}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        {i.estado !== "pagada" && (
                          <button type="button" onClick={() => marcarPagada(i.id)} className="text-caption text-ivory/55 hover:text-gold border border-border-soft hover:border-gold/30 px-2.5 py-1 rounded-md transition-colors whitespace-nowrap">
                            Marcar pagada
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="px-5 py-3 border-t border-border-soft/50 flex items-center justify-between text-caption text-ivory/55">
                <span>{ingresos.length} ingreso{ingresos.length === 1 ? "" : "s"}</span>
                <span className="font-semibold text-ivory/75 tabular-nums">Total · {money(total)} COP</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ════════ SECCIÓN B · MATRÍCULAS AULENTRA ════════ */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="h-5 w-1 rounded-full bg-ivory/15" />
          <h3 className="text-h3 font-bold text-ivory/80">Volumen de matrículas · Aulentra</h3>
        </div>
        <div className="rounded-card border border-border-soft border-dashed bg-surface-elevated/30 px-6 py-10 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-gold/20 bg-gold/[0.06]">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="text-gold/60">
              <path d="M4 7h16M4 12h16M4 17h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </div>
          <div className="text-small font-semibold text-ivory/80">Se conectará automáticamente con Aulentra</div>
          <p className="mt-2 text-caption text-ivory/45 max-w-[420px] mx-auto leading-relaxed">
            Cada factura y pago de matrícula generado en Aulentra aparecerá aquí en tiempo real
            (Fase 2 · integración por webhook). Es solo lectura: refleja el volumen económico de la plataforma.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ---------- helpers ---------- */

function SummaryCard({
  label,
  value,
  hint,
  tone = "pos",
  accent = false,
}: {
  label: string;
  value: string;
  hint: string;
  tone?: "pos" | "warn";
  accent?: boolean;
}) {
  return (
    <div className={cn("relative rounded-card border p-5 overflow-hidden", accent ? "border-gold/25 bg-surface-elevated" : "border-border-soft bg-surface-elevated/60")}>
      {accent && <div className="absolute top-0 left-0 right-0 h-[2px] bg-gold-gradient" />}
      <div className="text-[10px] uppercase tracking-[0.22em] text-ivory/40 mb-2">{label}</div>
      <div className={cn("text-h3 font-bold leading-none tabular-nums", tone === "warn" ? "text-amber-200/90" : "text-ivory")}>{value}</div>
      <div className="mt-2 text-caption text-ivory/50">{hint}</div>
    </div>
  );
}
