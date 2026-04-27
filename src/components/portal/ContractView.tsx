"use client";

import { useState } from "react";
import { type NoventorSession } from "@/lib/noventor-auth";
import { type ContractInvoice, invoiceStatusLabel } from "@/lib/noventor-mock-data";
import { cn } from "@/lib/cn";

interface Props { session: NoventorSession }

/**
 * Bloque 4 · Contrato con Noventor
 * Resumen del plan + condiciones + tabla de facturas descargables.
 * Matriz de visibilidad:
 *   - admin_finance → ve todo (importes, método de pago editable)
 *   - admin_org sin finance → ve todo pero importes redactados (•••)
 *   - user → no llega aquí (gate en la ruta)
 */
export function ContractView({ session }: Props) {
  const org = session.organization;
  const contract = org.contract;
  const isFinance = session.user.roles.includes("admin_finance");

  // Guardia defensiva por si la sesión está parcialmente cargada (debería prevenirlo
  // el schema migration en loadSession, pero belt-and-suspenders).
  if (!contract) {
    return (
      <div className="text-small text-ivory/60 tracking-normal normal-case">
        No se pudo cargar el contrato. Cierra sesión y vuelve a entrar para refrescar los datos.
      </div>
    );
  }

  const priceDisplay = (value: string) => (isFinance ? value : maskMoney(value));

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-h2 font-bold text-ivory leading-tight">Contrato con Noventor</h1>
        <p className="mt-2 text-body text-ivory/65 tracking-normal normal-case max-w-[680px]">
          Resumen del contrato activo de {org.name}, facturación y método de pago.
          {!isFinance && " Los importes completos están reservados al administrador financiero."}
        </p>
      </header>

      {/* Resumen del plan */}
      <section className="rounded-card border border-border-soft bg-surface-elevated overflow-hidden">
        <div className="h-[2px] bg-gold-gradient" />
        <div className="p-6 md:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
            <div>
              <p className="text-caption uppercase tracking-[0.18em] text-gold/80 mb-1">Plan activo</p>
              <p className="text-h3 font-semibold text-ivory leading-tight">{org.plan}</p>
              <p className="mt-1 text-small text-ivory/60 tracking-normal normal-case">
                Contrato activo desde el {contract.startDate}
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-pill bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-caption font-semibold tracking-normal normal-case">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              Vigente
            </span>
          </div>

          <dl className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-5 border-t border-border-soft">
            <ContractField label="Precio mensual" value={priceDisplay(contract.priceMonthly)} />
            <ContractField label="Precio anual" value={priceDisplay(contract.priceYearly)} />
            <ContractField label="Facturación" value={contract.billingCadence === "yearly" ? "Anual" : "Mensual"} />
            <ContractField label="Próxima renovación" value={org.renewalDate} />
            <ContractField
              label="Método de pago"
              value={isFinance ? contract.paymentMethod : "Reservado a admin financiero"}
              className="sm:col-span-2"
            />
            <ContractField label="Herramientas incluidas" value={org.tools.map((t) => t.name).join(", ")} className="sm:col-span-2" />
          </dl>

          <div className="mt-6 flex flex-wrap gap-3">
            <RenegotiateButton canAct={true} orgName={org.name} />
            <button
              type="button"
              disabled
              title="Disponible pronto"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[6px] border border-border-strong/50 text-ivory/60 text-small font-medium tracking-wide cursor-not-allowed"
            >
              Descargar contrato completo <span className="text-caption text-ivory/40">· pronto</span>
            </button>
          </div>
        </div>
      </section>

      {/* Facturas */}
      <section>
        <h2 className="text-h3 font-semibold text-ivory leading-tight mb-1">Facturas</h2>
        <p className="text-small text-ivory/60 tracking-normal normal-case mb-4">
          Historial de facturación. {isFinance ? "Descarga cada factura en PDF." : "Las descargas están reservadas al administrador financiero."}
        </p>

        {contract.invoices.length === 0 ? (
          <div className="rounded-card border border-border-soft bg-surface-elevated p-8 text-center">
            <p className="text-small text-ivory/60 tracking-normal normal-case">
              Aún no se han emitido facturas para esta organización.
            </p>
          </div>
        ) : (
          <div className="rounded-card border border-border-soft bg-surface-elevated overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-small">
                <thead className="border-b border-border-soft bg-obsidian/40">
                  <tr>
                    <Th>Fecha</Th>
                    <Th>Concepto</Th>
                    <Th className="text-right">Importe</Th>
                    <Th>Estado</Th>
                    <Th aria-label="Acciones" />
                  </tr>
                </thead>
                <tbody>
                  {contract.invoices.map((inv) => (
                    <InvoiceRow key={inv.id} invoice={inv} canDownload={isFinance} priceDisplay={priceDisplay} />
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

function Th({ children, className, ...rest }: React.ThHTMLAttributes<HTMLTableCellElement>) {
  return (
    <th
      {...rest}
      className={cn("px-5 py-3 text-left text-caption uppercase tracking-[0.16em] text-ivory/55 font-semibold", className)}
    >
      {children}
    </th>
  );
}

function ContractField({ label, value, className }: { label: string; value: string; className?: string }) {
  return (
    <div className={className}>
      <dt className="text-caption uppercase tracking-[0.16em] text-ivory/45 mb-1">{label}</dt>
      <dd className="text-small text-ivory font-medium tracking-normal normal-case">{value}</dd>
    </div>
  );
}

function InvoiceRow({ invoice, canDownload, priceDisplay }: { invoice: ContractInvoice; canDownload: boolean; priceDisplay: (v: string) => string }) {
  const statusColor = invoice.status === "paid"
    ? "text-emerald-400 bg-emerald-500/10 border-emerald-500/30"
    : invoice.status === "pending"
    ? "text-amber-300 bg-amber-500/10 border-amber-500/30"
    : "text-red-300 bg-red-500/10 border-red-500/30";

  const [downloading, setDownloading] = useState(false);

  const handleDownload = () => {
    if (!canDownload) return;
    setDownloading(true);
    setTimeout(() => setDownloading(false), 900);
  };

  return (
    <tr className="border-b border-border-soft last:border-b-0">
      <td className="px-5 py-3 text-ivory tracking-normal normal-case whitespace-nowrap">{invoice.date}</td>
      <td className="px-5 py-3 text-ivory/75 tracking-normal normal-case">{invoice.concept}</td>
      <td className="px-5 py-3 text-right text-ivory font-medium tracking-normal normal-case whitespace-nowrap">{priceDisplay(invoice.amount)}</td>
      <td className="px-5 py-3">
        <span className={cn("inline-flex items-center gap-1.5 px-2 py-0.5 rounded-pill border text-caption font-semibold tracking-normal normal-case", statusColor)}>
          {invoiceStatusLabel(invoice.status)}
        </span>
      </td>
      <td className="px-5 py-3 text-right">
        <button
          type="button"
          onClick={handleDownload}
          disabled={!canDownload || downloading}
          title={canDownload ? "Descargar PDF (simulación)" : "Solo admin financiero"}
          className={cn(
            "inline-flex items-center gap-1.5 text-caption font-semibold tracking-normal normal-case",
            canDownload ? "text-gold hover:text-gold-soft transition-colors" : "text-ivory/30 cursor-not-allowed"
          )}
        >
          {downloading ? "Generando…" : canDownload ? "PDF ↓" : "— "}
        </button>
      </td>
    </tr>
  );
}

function RenegotiateButton({ canAct, orgName }: { canAct: boolean; orgName: string }) {
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState(`Hola, queremos revisar el plan actual de ${orgName}.`);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  if (!canAct) return null;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => { setSending(false); setSent(true); }, 700);
  };

  const close = () => { setOpen(false); setTimeout(() => { setSent(false); setNote(`Hola, queremos revisar el plan actual de ${orgName}.`); }, 200); };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[6px] bg-gold-gradient text-obsidian text-small font-semibold tracking-wide hover:brightness-105 transition"
      >
        Renegociar contrato
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Renegociar contrato"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-obsidian/70 backdrop-blur-sm"
          onClick={close}
        >
          <div
            className="w-full max-w-[520px] rounded-card bg-surface-elevated border border-gold/20 overflow-hidden shadow-[0_24px_60px_-12px_rgba(0,0,0,0.75)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-[2px] bg-gold-gradient" />
            <div className="p-6">
              <h3 className="text-h3 font-semibold text-ivory mb-1">Renegociar contrato</h3>
              <p className="text-small text-ivory/60 tracking-normal normal-case mb-5">
                Tu gestor recibirá tu solicitud y te propondrá una nueva estructura.
              </p>

              {!sent ? (
                <form onSubmit={submit} className="space-y-4">
                  <div>
                    <label htmlFor="reneg-note" className="block text-caption uppercase tracking-[0.16em] text-ivory/60 mb-1.5">Contexto</label>
                    <textarea
                      id="reneg-note"
                      rows={5}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      className="block w-full px-3 py-2.5 rounded-[6px] bg-obsidian/60 border border-border-strong/60 text-ivory text-small focus:outline-none focus:ring-1 focus:ring-gold/60 focus:border-gold/50 tracking-normal normal-case resize-none"
                    />
                  </div>

                  <div className="flex items-center gap-3 justify-end pt-2">
                    <button type="button" onClick={close} className="px-4 py-2 text-small text-ivory/70 hover:text-ivory tracking-normal normal-case">
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      disabled={sending || !note.trim()}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[6px] bg-gold-gradient text-obsidian text-small font-semibold tracking-wide disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {sending ? "Enviando…" : "Enviar solicitud"}
                    </button>
                  </div>
                </form>
              ) : (
                <div className="text-center py-4">
                  <p className="text-body font-semibold text-ivory mb-2">Solicitud enviada</p>
                  <p className="text-small text-ivory/60 tracking-normal normal-case mb-5">
                    Tu gestor te responderá con una propuesta concreta.
                    <br />
                    <span className="text-caption text-ivory/40">(Simulación · sin envío real hasta el backend)</span>
                  </p>
                  <button type="button" onClick={close} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[6px] border border-border-strong/50 text-small font-medium text-ivory hover:border-gold/40 hover:text-gold transition-colors">
                    Cerrar
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/** Reemplaza dígitos por bullets manteniendo formato (ej. "€2.400 / mes" → "€•.••• / mes"). */
function maskMoney(value: string): string {
  return value.replace(/\d/g, "•");
}
