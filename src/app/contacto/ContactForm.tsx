"use client";

import { contacto } from "@/content/contacto";

/**
 * ContactForm — UI del formulario de contacto.
 * Provisional: el handler real (POST a backend / email) se cablea más
 * adelante cuando definamos el destino. Por ahora solo previene el reload.
 */
export function ContactForm() {
  return (
    <form
      className="p-6 md:p-7 rounded-card bg-surface border border-border-soft"
      onSubmit={(e) => e.preventDefault()}
    >
      {contacto.form.fields.map((f) => (
        <div key={f.name} className="mb-5 last:mb-7">
          <label
            htmlFor={f.name}
            className="block text-caption uppercase tracking-[0.18em] text-ivory/55 mb-2"
          >
            {f.label}
          </label>
          {f.type === "textarea" ? (
            <textarea
              id={f.name}
              name={f.name}
              placeholder={f.placeholder}
              required={f.required}
              rows={4}
              className="w-full px-4 py-3 rounded-md bg-obsidian border border-border text-ivory placeholder-ivory/30 text-small focus:outline-none focus:border-gold transition-colors resize-y"
            />
          ) : (
            <input
              id={f.name}
              name={f.name}
              type={f.type}
              placeholder={f.placeholder}
              required={f.required}
              className="w-full px-4 py-3 rounded-md bg-obsidian border border-border text-ivory placeholder-ivory/30 text-small focus:outline-none focus:border-gold transition-colors"
            />
          )}
        </div>
      ))}
      <button
        type="submit"
        className="w-full px-7 py-3 rounded-md bg-gold-gradient text-obsidian font-semibold text-base hover:opacity-90 active:scale-[0.98] transition-all"
      >
        {contacto.form.submit}
      </button>

      <p className="mt-3 text-caption text-ivory/45 leading-relaxed">
        {contacto.form.support}
      </p>
    </form>
  );
}
