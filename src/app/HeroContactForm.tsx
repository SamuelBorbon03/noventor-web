"use client";

import type { ReactNode } from "react";
import { landing } from "@/content/landing";

const inputClasses =
  "w-full px-4 py-2.5 rounded-md bg-obsidian border border-border text-ivory placeholder-ivory/30 text-small focus:outline-none focus:border-gold transition-colors";

const labelClasses =
  "block text-caption uppercase tracking-[0.18em] text-ivory/55 mb-1.5";

function OptionalTag() {
  return (
    <span className="ml-2 text-[10px] tracking-normal lowercase text-ivory/35 align-middle">
      opcional
    </span>
  );
}

function FieldLabel({ htmlFor, children, optional = false }: {
  htmlFor: string;
  children: ReactNode;
  optional?: boolean;
}) {
  return (
    <label htmlFor={htmlFor} className={labelClasses}>
      {children}
      {optional && <OptionalTag />}
    </label>
  );
}

/**
 * HeroContactForm — formulario empresarial en la columna derecha del hero.
 *
 * 7 campos requeridos + 2 opcionales (sitio web, teléfono) + 1 adjunto
 * opcional. Diseñado para qualificar leads B2B sin sentir interrogatorio:
 * pide cargo + empresa + sitio web + tamaño (señales claras de B2B serio)
 * pero deja el qualifying real para el textarea abierto.
 *
 * Handler real pendiente — submit actualmente solo previene reload. Se
 * cableará a backend (Resend / FormSpree / Vercel function) cuando se
 * defina destino de los leads.
 */
export function HeroContactForm() {
  const { eyebrow, headline, helper, submit, microcopy, sizeOptions } =
    landing.heroForm;

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="relative p-6 md:p-7 rounded-card bg-surface border border-border/60 overflow-hidden"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gold-gradient" />

      <div className="text-caption uppercase tracking-[0.22em] text-gold mb-2">
        {eyebrow}
      </div>
      <h2 className="text-h3 text-ivory font-bold leading-snug mb-3">
        {headline}
      </h2>
      <p className="text-small text-ivory/70 leading-relaxed mb-6">{helper}</p>

      <div className="space-y-4">
        <div>
          <FieldLabel htmlFor="hf-nombre">Nombre completo</FieldLabel>
          <input
            id="hf-nombre"
            name="nombre"
            type="text"
            required
            placeholder="Tu nombre"
            className={inputClasses}
            autoComplete="name"
          />
        </div>

        <div>
          <FieldLabel htmlFor="hf-cargo">Cargo o rol</FieldLabel>
          <input
            id="hf-cargo"
            name="cargo"
            type="text"
            required
            placeholder="Director, gerente, fundador…"
            className={inputClasses}
            autoComplete="organization-title"
          />
        </div>

        <div>
          <FieldLabel htmlFor="hf-empresa">Empresa u organización</FieldLabel>
          <input
            id="hf-empresa"
            name="empresa"
            type="text"
            required
            placeholder="Nombre legal de tu organización"
            className={inputClasses}
            autoComplete="organization"
          />
        </div>

        <div>
          <FieldLabel htmlFor="hf-web" optional>Sitio web</FieldLabel>
          <input
            id="hf-web"
            name="web"
            type="url"
            placeholder="https://tu-empresa.com"
            className={inputClasses}
            autoComplete="url"
          />
        </div>

        <div>
          <FieldLabel htmlFor="hf-email">Email corporativo</FieldLabel>
          <input
            id="hf-email"
            name="email"
            type="email"
            required
            placeholder="tu@empresa.com"
            className={inputClasses}
            autoComplete="email"
          />
        </div>

        <div>
          <FieldLabel htmlFor="hf-telefono" optional>Teléfono</FieldLabel>
          <input
            id="hf-telefono"
            name="telefono"
            type="tel"
            placeholder="+57 300 000 0000"
            className={inputClasses}
            autoComplete="tel"
          />
        </div>

        <div>
          <FieldLabel htmlFor="hf-tamano">
            Tamaño aproximado de la organización
          </FieldLabel>
          <select
            id="hf-tamano"
            name="tamano"
            required
            defaultValue=""
            className={inputClasses}
          >
            <option value="" disabled>
              Selecciona el tamaño
            </option>
            {sizeOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <FieldLabel htmlFor="hf-mensaje">Cuéntanos qué pasa</FieldLabel>
          <textarea
            id="hf-mensaje"
            name="mensaje"
            required
            rows={5}
            placeholder="Describe brevemente la problemática — qué falla, qué has intentado, qué resultado buscas."
            className={`${inputClasses} resize-y leading-relaxed`}
          />
        </div>

        <div>
          <FieldLabel htmlFor="hf-documento" optional>Adjuntar documento</FieldLabel>
          <input
            id="hf-documento"
            name="documento"
            type="file"
            accept=".pdf,.doc,.docx,.txt,.md,.rtf"
            className="block w-full text-small text-ivory/70 file:mr-3 file:py-2 file:px-4 file:rounded-md file:border-0 file:bg-gold/15 file:text-gold file:font-medium file:text-caption file:uppercase file:tracking-[0.16em] file:cursor-pointer hover:file:bg-gold/25 cursor-pointer"
          />
          <p className="mt-1.5 text-caption text-ivory/40 leading-relaxed">
            Si ya tienes un brief, RFP o diagnóstico previo · PDF, DOC, TXT.
          </p>
        </div>
      </div>

      <button
        type="submit"
        className="mt-7 w-full px-7 py-3 rounded-md bg-gold-gradient text-obsidian font-semibold text-base hover:opacity-90 active:scale-[0.98] shadow-card hover:shadow-card-h transition-all"
      >
        {submit}
      </button>

      <p className="mt-3 text-caption text-ivory/45 leading-relaxed">
        {microcopy}
      </p>
    </form>
  );
}
