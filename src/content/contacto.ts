/**
 * Página /contacto — CTA + formulario + canales.
 * Fuentes: 02-copy/08-cta.md.
 *
 * Copy editorial extraído literal. Form fields siguen la regla del doc:
 * "máximo 3 campos: nombre, email, mensaje".
 *
 * Hrefs externos (mailto, LinkedIn, etc.) quedan en "#" — el usuario definirá
 * el routing definitivo más adelante (regla project_web_hyperlinks_pending).
 */

export const contacto = {
  hero: {
    eyebrow: "Hablemos",
    headline: "¿Tienes una problemática que frena tu progreso?",
    subtitle:
      "Noventor no empieza con una propuesta comercial. Empieza por entender tu problema. Si hay una problemática real que necesita solución, conversemos.",
  },

  // — Formulario (estructura sugerida por 02-copy/08-cta.md: máximo 3 campos)
  form: {
    eyebrow: "Conversación",
    headline: "Cuéntanos qué pasa.",
    helper: "Tres campos. Una respuesta directa. Sin formularios de 20 campos.",
    fields: [
      { name: "nombre",  label: "Nombre",  placeholder: "Tu nombre",  type: "text",     required: true },
      { name: "email",   label: "Email",   placeholder: "tu@email.com", type: "email",  required: true },
      { name: "mensaje", label: "Mensaje", placeholder: "Cuál es la problemática que buscas resolver", type: "textarea", required: true },
    ],
    submit: "Enviar",
    support: "Sin compromiso. Sin formularios de 20 campos. Una conversación real sobre un problema real.",
  },

  // — Canales alternativos (de 02-copy/08-cta.md)
  // Hrefs en "#" hasta que el usuario active rutas reales (memoria: project_web_hyperlinks_pending).
  canales: {
    eyebrow: "O contáctanos directo",
    items: [
      { label: "Email",     value: "contacto@noventor.com", href: "#" },
      { label: "LinkedIn",  value: "Noventor",              href: "#" },
      { label: "Ubicación", value: "Colombia",              href: undefined },
    ],
  },

  // — Frase de cierre / firma (de 02-copy/08-cta.md y documento-maestro § 3)
  signature: "Existimos para convertir problemáticas complejas en progreso tangible.",
} as const;
