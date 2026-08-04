"use client";

import { useState } from "react";

type Status = "idle" | "sending" | "success" | "error";

const FIELD =
  "w-full rounded-[6px] bg-surface border border-border-strong text-ivory text-small px-4 py-3 placeholder:text-ivory/25 focus:outline-none focus:border-gold/40 transition-colors";
const LABEL =
  "block text-caption uppercase tracking-[0.14em] text-ivory/55 mb-2";

/**
 * Formulario de contacto funcional. Envía a /api/contacto, que guarda el
 * mensaje en la base de datos → aparece en la Bandeja del panel /admin.
 */
export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    organization: "",
    motivo: "",
    message: "",
  });

  const update =
    (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError("Completa al menos nombre, correo y mensaje.");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error || "No se pudo enviar. Intenta de nuevo.");
        setStatus("error");
        return;
      }
      setStatus("success");
    } catch {
      setError("No se pudo enviar. Revisa tu conexión e intenta de nuevo.");
      setStatus("error");
    }
  };

  return (
    <div className="rounded-card border border-gold/20 bg-surface-elevated overflow-hidden">
      <div className="h-[2px] bg-gold-gradient" />
      <div className="p-8">
        {status === "success" ? (
          <div className="py-8 text-center">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-gold/30 bg-gold/10">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" className="text-gold">
                <path d="M5 12.5 L10 17.5 L19 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="text-h3 font-bold text-ivory mb-2">¡Mensaje enviado!</div>
            <p className="text-small text-ivory/55 leading-relaxed max-w-[340px] mx-auto">
              Gracias por escribirnos. Lo revisamos y te respondemos en menos de 48 horas.
            </p>
          </div>
        ) : (
          <>
            <div className="text-h3 font-bold text-ivory mb-1">Inicia una conversación</div>
            <p className="text-small text-ivory/50 mb-8">
              Cuéntanos sobre tu organización y el problema que quieres resolver.
            </p>

            <form className="space-y-5" onSubmit={onSubmit} noValidate>
              <div>
                <label className={LABEL}>Nombre completo</label>
                <input type="text" value={form.name} onChange={update("name")} placeholder="Tu nombre" className={FIELD} />
              </div>
              <div>
                <label className={LABEL}>Correo electrónico</label>
                <input type="email" value={form.email} onChange={update("email")} placeholder="tu@empresa.com" className={FIELD} />
              </div>
              <div>
                <label className={LABEL}>Organización</label>
                <input type="text" value={form.organization} onChange={update("organization")} placeholder="Nombre de tu empresa o institución" className={FIELD} />
              </div>
              <div>
                <label className={LABEL}>Motivo del contacto</label>
                <select value={form.motivo} onChange={update("motivo")} className={FIELD}>
                  <option value="">Selecciona una opción</option>
                  <option value="aulentra">Información sobre Aulentra</option>
                  <option value="partnership">Alianza estratégica</option>
                  <option value="inversion">Inversión</option>
                  <option value="prensa">Prensa</option>
                  <option value="otro">Otro</option>
                </select>
              </div>
              <div>
                <label className={LABEL}>Mensaje</label>
                <textarea rows={4} value={form.message} onChange={update("message")} placeholder="Cuéntanos el problema que quieres resolver..." className={`${FIELD} resize-none`} />
              </div>

              {error && (
                <p className="text-[12px] text-rose-300/90 leading-relaxed">{error}</p>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full rounded-[6px] bg-gold text-obsidian font-semibold text-small tracking-wide py-3.5 hover:bg-gold-deep disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {status === "sending" ? "Enviando…" : "Enviar mensaje"}
              </button>
              <p className="text-[11px] text-ivory/30 text-center leading-relaxed">
                Tu información solo se usa para esta conversación.
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
