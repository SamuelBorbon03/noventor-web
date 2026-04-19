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

  // — Form de contacto B2B (en el hero, lado derecho)
  // Diseño: 7 campos esenciales + adjunto opcional, optimizado para leads
  // empresariales cualificados. Versión "lite" (3 campos) vive en /contacto.
  heroForm: {
    eyebrow: "Inicia una conversación",
    headline: "Cuéntanos qué problema necesitas resolver.",
    helper:
      "Respondemos en menos de 48h con preguntas concretas. No con una plantilla.",
    submit: "Iniciar conversación",
    microcopy:
      "Tu información solo se usa para esta conversación. Nada de marketing automatizado.",
    sizeOptions: [
      { value: "<20",      label: "Menos de 20 personas" },
      { value: "20-100",   label: "20 a 100 personas" },
      { value: "100-500",  label: "100 a 500 personas" },
      { value: "500-2000", label: "500 a 2.000 personas" },
      { value: "+2000",    label: "Más de 2.000 personas" },
    ],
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
  // Cada fase tiene `brief` (1 línea siempre visible bajo el título) y
  // `body` (descripción completa que aparece al hacer click en la fase).
  ciclo: {
    eyebrow: "Cómo trabajamos",
    headline: "Seis fases, un ciclo.",
    helper: "Click en cualquier fase para ver el detalle.",
    steps: [
      {
        n: "01",
        title: "Observar",
        brief: "Analizamos el sector. Identificamos fricciones reales.",
        body:
          "Analizamos el sector. Identificamos patrones, fricciones, puntos de quiebre. Buscamos problemáticas reales, no oportunidades de negocio.",
      },
      {
        n: "02",
        title: "Investigar",
        brief: "Profundizamos en el problema. No avanzamos sin comprender.",
        body:
          "Profundizamos en la problemática. Contexto, variables, restricciones, intentos previos. No avanzamos hasta comprender.",
      },
      {
        n: "03",
        title: "Diagnosticar",
        brief: "Separamos síntomas de causas con precisión.",
        body:
          "Separamos síntomas de causas. Definimos con precisión qué necesita cambiar y por qué. El diagnóstico determina todo lo que sigue.",
      },
      {
        n: "04",
        title: "Diseñar",
        brief: "Creamos la solución adaptada al contexto real.",
        body:
          "Creamos la solución. Estratégica cuando el problema es de enfoque. Tecnológica cuando requiere escala. Siempre adaptada al contexto real.",
      },
      {
        n: "05",
        title: "Ejecutar",
        brief: "Construimos. Implementamos. Entregamos funcionando.",
        body:
          "Construimos. Implementamos. No entregamos un plan — entregamos una solución funcionando. Donde la mayoría falla, Noventor empieza lo importante.",
      },
      {
        n: "06",
        title: "Verificar",
        brief: "Medimos impacto. No declaramos victoria sin verificarlo.",
        body:
          "¿El problema se resolvió? ¿El impacto es medible? Si la respuesta es no, el ciclo continúa. No declaramos victoria hasta que el progreso sea verificable.",
      },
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
