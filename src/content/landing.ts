/**
 * Home (/) de Noventor — contenido "abrebocas".
 *
 * La home es un resumen que genera apropiación con la marca e invita a
 * profundizar en las páginas interiores. NO duplica el contenido completo
 * de /enfoque, /impacto, /soluciones, /nosotros — solo muestra la esencia
 * y linkea a la ruta correspondiente.
 *
 * Todo el copy viene de fuentes oficiales (hero, manifiesto, pilares, ciclo,
 * sector activo, CTA, firma) — ninguna propuesta provisional en este archivo.
 */

export const landing = {
  meta: {
    brand: "Noventor",
    concept: "Progreso, investigación y solución.",
    slogan: "Transformamos problemáticas reales en soluciones de alto impacto.",
  },

  // — Hero (de identidad institucional + 02-copy/01-hero.md)
  hero: {
    eyebrow: "Progreso · Investigación · Solución",
    headline: "Transformamos problemáticas reales en soluciones de alto impacto.",
    subtitle:
      "Noventor investiga las problemáticas que frenan el progreso de empresas y sectores. Las comprende. Las transforma en soluciones estratégicas y tecnológicas que generen resultados sostenibles.",
    ctaPrimary:   { label: "Conoce nuestro enfoque", href: "/enfoque" },
    ctaSecondary: { label: "Hablemos",               href: "/contacto" },
  },

  // — Manifiesto (de 02-copy/02-problema.md + 02-copy/03-enfoque.md)
  manifiesto: {
    eyebrow: "Nuestra premisa",
    headline: "El problema no es la falta de herramientas. Es la falta de comprensión.",
    quote: "No empezamos por la solución. Empezamos por el problema.",
    link: { label: "Conoce nuestro enfoque", href: "/enfoque" },
  },

  // — Tres pilares (compacto · de 02-copy/03-enfoque.md)
  pilares: {
    eyebrow: "Los tres pilares",
    headline: "Tres pilares. Sin jerarquía.",
    items: [
      { label: "Progreso",      meaning: "La dirección de todo lo que hacemos." },
      { label: "Investigación", meaning: "El método que nos distingue." },
      { label: "Solución",      meaning: "El resultado que entregamos." },
    ],
    link: { label: "Explora los tres pilares", href: "/enfoque" },
  },

  // — Ciclo (timeline compacta · de 02-copy/04-como-trabaja.md)
  ciclo: {
    eyebrow: "Cómo trabajamos",
    headline: "Seis fases, un ciclo.",
    steps: [
      { n: "01", title: "Observar" },
      { n: "02", title: "Investigar" },
      { n: "03", title: "Diagnosticar" },
      { n: "04", title: "Diseñar" },
      { n: "05", title: "Ejecutar" },
      { n: "06", title: "Verificar" },
    ],
    link: { label: "Ver el proceso completo", href: "/enfoque" },
  },

  // — Área de impacto destacada · Aulentra (compacto · de 05-areas-de-impacto.md)
  impacto: {
    eyebrow: "Donde actuamos",
    headline: "Donde hay problemática real, hay transformación.",
    sector: {
      label: "Sector activo",
      name: "Educación",
      brandName: "Aulentra",
      brandTagline: "Sistema operativo académico",
      pitch:
        "Un sistema operativo académico que organiza la operación completa de una institución educativa: estructura, personas, operación, horarios y visibilidad.",
      cta: { label: "Conocer Aulentra", href: "#" }, // href pendiente · memoria project_web_hyperlinks_pending
    },
    link: { label: "Ver todas las áreas de impacto", href: "/impacto" },
  },

  // — CTA final (de 02-copy/08-cta.md + documento-maestro § 3)
  cta: {
    eyebrow: "Hablemos",
    headline: "¿Tienes una problemática que frena tu progreso?",
    subtitle:
      "Noventor no empieza con una propuesta comercial. Empieza por entender tu problema. Si hay una problemática real que necesita solución, conversemos.",
    ctaPrimary: { label: "Hablemos", href: "/contacto" },
    signature: "Existimos para convertir problemáticas complejas en progreso tangible.",
  },
} as const;
