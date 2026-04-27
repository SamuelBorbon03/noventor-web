"use client";

import { useState } from "react";
import { type NoventorSession } from "@/lib/noventor-auth";
import { cn } from "@/lib/cn";

interface Props { session: NoventorSession }

/**
 * Bloque 5 · Tu gestor Noventor
 * Card persona + formulario de mensaje (mock) + historial de conversaciones.
 * Todos los roles ven la información; solo admin_org y admin_finance pueden enviar mensajes.
 */
export function AccountManagerCard({ session }: Props) {
  const manager = session.organization.accountManager;
  const availability = session.organization.managerAvailability ?? "available";
  const conversations = session.organization.managerConversations ?? [];
  const canAct = session.user.roles.includes("admin_org") || session.user.roles.includes("admin_finance");

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-h2 font-bold text-ivory leading-tight">Tu gestor Noventor</h1>
        <p className="mt-2 text-body text-ivory/65 tracking-normal normal-case max-w-[680px]">
          Tu punto de contacto humano con Noventor. No es soporte anónimo: una persona concreta que conoce el contexto de tu organización.
        </p>
      </header>

      {/* Card persona */}
      <section className="rounded-card border border-border-soft bg-surface-elevated overflow-hidden">
        <div className="h-[2px] bg-gold-gradient" />
        <div className="p-6 md:p-8 flex flex-col md:flex-row gap-6 md:gap-8 items-start">
          {/* Avatar grande */}
          <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-gold-gradient flex items-center justify-center text-obsidian font-bold text-h3 shrink-0">
            {manager.initials}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-3 mb-2">
              <h2 className="text-h3 font-semibold text-ivory leading-tight">{manager.name}</h2>
              <AvailabilityChip availability={availability} />
            </div>
            <p className="text-small text-ivory/70 tracking-normal normal-case mb-5">{manager.role}</p>

            <dl className="grid sm:grid-cols-2 gap-4 mb-6">
              <ContactField label="Email" value={manager.email} />
              <ContactField label="Teléfono" value={manager.phone} />
            </dl>

            <div className="flex flex-wrap gap-3">
              <SendMessageButton canAct={canAct} managerName={manager.name} />
              <button
                type="button"
                disabled
                title="Disponible pronto"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[6px] border border-border-strong/50 text-ivory/70 text-small font-medium tracking-wide cursor-not-allowed"
              >
                Agendar reunión <span className="text-caption text-ivory/40">· pronto</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Historial de conversaciones */}
      <section>
        <h2 className="text-h3 font-semibold text-ivory leading-tight mb-4">Conversaciones recientes</h2>
        {conversations.length === 0 ? (
          <p className="text-small text-ivory/60 tracking-normal normal-case">
            Aún no hay conversaciones registradas con tu gestor.
          </p>
        ) : (
          <ul className="space-y-3">
            {conversations.map((conv, i) => (
              <li key={i} className="rounded-card border border-border-soft bg-surface-elevated p-5">
                <div className="flex items-start justify-between gap-4 mb-1.5 flex-wrap">
                  <p className="text-small font-semibold text-ivory tracking-normal normal-case">
                    {conv.subject}
                  </p>
                  <span className="text-caption text-ivory/50 tracking-normal normal-case shrink-0">
                    {conv.date}
                  </span>
                </div>
                <p className="text-small text-ivory/65 tracking-normal normal-case leading-relaxed">
                  <span className={cn(
                    "inline-block mr-2 px-1.5 py-0.5 rounded-[3px] text-[9pt] font-semibold uppercase tracking-wider align-middle",
                    conv.lastMessageFromClient
                      ? "bg-ivory/10 text-ivory/70"
                      : "bg-gold/15 text-gold"
                  )}>
                    {conv.lastMessageFromClient ? "Tú" : "Gestor"}
                  </span>
                  {conv.preview}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

function AvailabilityChip({ availability }: { availability: "available" | "out_of_office" }) {
  if (availability === "available") {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-pill bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-caption font-medium tracking-normal normal-case">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
        Disponible
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-pill bg-amber-500/10 border border-amber-500/30 text-amber-300 text-caption font-medium tracking-normal normal-case">
      <span className="w-1.5 h-1.5 rounded-full bg-amber-300" />
      Fuera de oficina
    </span>
  );
}

function ContactField({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-caption uppercase tracking-[0.16em] text-ivory/45 mb-1">{label}</dt>
      <dd className="text-small text-ivory tracking-normal normal-case">{value}</dd>
    </div>
  );
}

function SendMessageButton({ canAct, managerName }: { canAct: boolean; managerName: string }) {
  const [open, setOpen] = useState(false);
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  if (!canAct) {
    return (
      <button
        type="button"
        disabled
        title="El envío de mensajes está reservado para administradores de la organización"
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[6px] border border-border-strong/50 text-ivory/50 text-small font-medium tracking-wide cursor-not-allowed"
      >
        Enviar mensaje
      </button>
    );
  }

  const reset = () => { setSubject(""); setBody(""); setSent(false); };
  const close = () => { setOpen(false); setTimeout(reset, 200); };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !body.trim()) return;
    setSending(true);
    setTimeout(() => { setSending(false); setSent(true); }, 700);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[6px] bg-gold-gradient text-obsidian text-small font-semibold tracking-wide hover:brightness-105 transition"
      >
        Enviar mensaje
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Enviar mensaje al gestor"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-obsidian/70 backdrop-blur-sm"
          onClick={close}
        >
          <div
            className="w-full max-w-[520px] rounded-card bg-surface-elevated border border-gold/20 overflow-hidden shadow-[0_24px_60px_-12px_rgba(0,0,0,0.75)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-[2px] bg-gold-gradient" />
            <div className="p-6">
              <h3 className="text-h3 font-semibold text-ivory mb-1">Mensaje a {managerName}</h3>
              <p className="text-small text-ivory/60 tracking-normal normal-case mb-5">
                Recibirás su respuesta por email en máximo 48h.
              </p>

              {!sent ? (
                <form onSubmit={submit} className="space-y-4">
                  <div>
                    <label htmlFor="msg-subject" className="block text-caption uppercase tracking-[0.16em] text-ivory/60 mb-1.5">Asunto</label>
                    <input
                      id="msg-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="¿Sobre qué nos escribes?"
                      className="block w-full px-3 py-2.5 rounded-[6px] bg-obsidian/60 border border-border-strong/60 text-ivory placeholder:text-ivory/30 text-small focus:outline-none focus:ring-1 focus:ring-gold/60 focus:border-gold/50 tracking-normal normal-case"
                    />
                  </div>
                  <div>
                    <label htmlFor="msg-body" className="block text-caption uppercase tracking-[0.16em] text-ivory/60 mb-1.5">Mensaje</label>
                    <textarea
                      id="msg-body"
                      rows={5}
                      value={body}
                      onChange={(e) => setBody(e.target.value)}
                      placeholder="Cuéntale a tu gestor lo que necesitas…"
                      className="block w-full px-3 py-2.5 rounded-[6px] bg-obsidian/60 border border-border-strong/60 text-ivory placeholder:text-ivory/30 text-small focus:outline-none focus:ring-1 focus:ring-gold/60 focus:border-gold/50 tracking-normal normal-case resize-none"
                    />
                  </div>

                  <div className="flex items-center gap-3 justify-end pt-2">
                    <button
                      type="button"
                      onClick={close}
                      className="px-4 py-2 text-small text-ivory/70 hover:text-ivory tracking-normal normal-case"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      disabled={sending || !subject.trim() || !body.trim()}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[6px] bg-gold-gradient text-obsidian text-small font-semibold tracking-wide disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {sending ? "Enviando…" : "Enviar mensaje"}
                    </button>
                  </div>
                </form>
              ) : (
                <div className="text-center py-6">
                  <div className="w-12 h-12 mx-auto rounded-full bg-gold/15 flex items-center justify-center mb-4">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gold">
                      <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <p className="text-body font-semibold text-ivory mb-2">Mensaje enviado</p>
                  <p className="text-small text-ivory/60 tracking-normal normal-case mb-5">
                    {managerName} te responderá pronto por email.
                    <br/>
                    <span className="text-caption text-ivory/40">(Simulación · la entrega real llega con el backend)</span>
                  </p>
                  <button
                    type="button"
                    onClick={close}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[6px] border border-border-strong/50 text-small font-medium text-ivory hover:border-gold/40 hover:text-gold transition-colors"
                  >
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
