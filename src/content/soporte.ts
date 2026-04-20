/**
 * Página /soporte — Canal de soporte para clientes/leads con problemática
 * activa. Distinto del HeroContactForm de la home (que es lead capture
 * para prospectos nuevos).
 *
 * Antes era /contacto (renombrada el 2026-04-19, ver memoria
 * project_noventor_soporte_route).
 *
 * Hrefs externos quedan en "#" — el usuario definirá routing y backend
 * de tickets de soporte más adelante.
 */

export const soporte = {
  hero: {
    eyebrow: "Soporte",
    headline: "¿Tienes una problemática activa que necesita atención?",
    subtitle:
      "El canal de soporte de Noventor para casos en curso. Reporta tu problemática y nuestro equipo te contacta con un próximo paso concreto.",
  },

  // — Brand mark anclado al fondo de la columna izquierda. Logo primary
  //   transparente (procesado del brand kit) + concepto institucional debajo.
  brandMark: {
    slogan: "Noventor es progreso, investigación y solución.",
  },

  // — Formulario de soporte (3 campos esenciales)
  // Backend pendiente: cuando se cablee, debe crear un ticket / llamada
  // al equipo Noventor. Decisión técnica futura del usuario y su socio.
  form: {
    eyebrow: "Solicitar soporte",
    headline: "Cuéntanos qué necesitas.",
    helper: "Tres campos. Atención directa del equipo.",
    fields: [
      { name: "nombre",  label: "Nombre",  placeholder: "Tu nombre",                 type: "text",     required: true },
      { name: "email",   label: "Email",   placeholder: "tu@email.com",              type: "email",    required: true },
      { name: "mensaje", label: "Caso",    placeholder: "Describe la situación que necesitas resolver", type: "textarea", required: true },
    ],
    submit: "Solicitar soporte",
    support: "Respondemos en menos de 48h.",
  },

  // — Canales alternativos (mismos que /contacto antes)
  canales: {
    eyebrow: "O contáctanos directo",
    items: [
      { label: "Email",     value: "soporte@noventor.com", href: "#" },
      { label: "LinkedIn",  value: "Noventor",             href: "#" },
      { label: "Ubicación", value: "Colombia",             href: undefined },
    ],
  },

  // — Firma editorial (mismo propósito corporativo)
  signature: "Existimos para convertir problemáticas complejas en progreso tangible.",
} as const;
