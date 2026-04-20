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

  // — Brand mark anclado al fondo de la columna izquierda (rellena el void
  //   bajo el headline para emparejar con altura del form a la derecha).
  //   Wordmark Noventor + slogan oficial — pesa visualmente sin recurrir
  //   a otro bloque de copy.
  brandMark: {
    // Slogan editorial debajo del logo — la promesa central que define
    // la relación con Noventor (misma usada en home). El slogan oficial
    // "Transformamos problemáticas reales en soluciones de alto impacto"
    // ya está dentro del PNG primary, así que aquí va este complemento.
    slogan: "Tu parte es traer el problema. La nuestra, comprenderlo.",
  },

  // — Formulario (estructura sugerida por 02-copy/08-cta.md: máximo 3 campos)
  form: {
    eyebrow: "Conversación",
    headline: "Cuéntanos qué pasa.",
    helper: "Tres campos y una conversación real.",
    fields: [
      { name: "nombre",  label: "Nombre",  placeholder: "Tu nombre",  type: "text",     required: true },
      { name: "email",   label: "Email",   placeholder: "tu@email.com", type: "email",  required: true },
      { name: "mensaje", label: "Mensaje", placeholder: "Cuál es la problemática que buscas resolver", type: "textarea", required: true },
    ],
    submit: "Enviar mensaje",
    support: "Respondemos en menos de 48h.",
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
