/**
 * Página /nosotros — Identidad institucional de Noventor.
 * Fuentes: noventor_identidad_institucional_final.pdf,
 *          01-context/documento-maestro.md,
 *          01-context/base-conceptual.md.
 *
 * Identidad (Visión, Misión, Propósito, Eslogan, Concepto, Valores, Principios,
 * Qué es / Qué no es, Tono) — TODO extraído literal de los documentos oficiales.
 *
 * Equipo e Historia → PROPUESTA mía. Marcadas como provisional para que el
 * usuario y su socio las validen antes de quedar definitivas.
 */

export const nosotros = {
  hero: {
    eyebrow: "Sobre Noventor",
    headline: "Existimos para convertir problemáticas complejas en progreso tangible.",
    subtitle:
      "Noventor es una empresa de progreso empresarial que utiliza investigación, innovación y tecnología como instrumentos para resolver problemáticas reales en sectores que necesitan transformación.",
  },

  // — Visión (de identidad institucional + documento-maestro § 1)
  vision: {
    eyebrow: "Visión",
    body:
      "Ser para 2030 una empresa líder en Latinoamérica en progreso empresarial, investigación aplicada e innovación, reconocida por identificar problemáticas clave en distintos nichos y sectores económicos, y transformarlas en soluciones tecnológicas y estratégicas que generen eficiencia, crecimiento sostenible e impacto real para las empresas y la sociedad.",
  },

  // — Misión (de identidad institucional + documento-maestro § 2)
  mision: {
    eyebrow: "Misión",
    body:
      "Identificar las problemáticas que frenan el progreso de empresas y sectores, comprender su raíz y transformarlas en soluciones que impulsen evolución, competitividad y sostenibilidad. Lo hacemos uniendo investigación, innovación, tecnología y ejecución estratégica, con el propósito de generar impacto real y progreso tangible.",
  },

  // — Propósito · Eslogan · Concepto institucional (3 frases núcleo)
  declaraciones: [
    {
      label: "Propósito corporativo",
      body: "Existimos para convertir problemáticas complejas en progreso tangible.",
    },
    {
      label: "Eslogan",
      body: "Transformamos problemáticas reales en soluciones de alto impacto.",
    },
    {
      label: "Concepto institucional",
      body: "Noventor es progreso, investigación y solución.",
    },
  ],

  // — Qué es Noventor / qué no es (de 01-context/base-conceptual.md)
  identidad: {
    eyebrow: "Quiénes somos",
    headline: "Noventor no es una agencia, ni una consultora, ni una software factory.",
    quees:
      "Noventor es una empresa de progreso empresarial que utiliza investigación, innovación y tecnología como instrumentos para resolver problemáticas reales en sectores que necesitan transformación.",
    queNoEs: [
      {
        label: "Una software factory",
        body: "No construye lo que otros piden. Construye lo que su investigación identifica como necesario.",
      },
      {
        label: "Una consultora",
        body: "No entrega diagnósticos para que otros ejecuten. Noventor ejecuta.",
      },
      {
        label: "Una startup",
        body: "No busca product-market fit por prueba y error. Investiga primero, construye después.",
      },
      {
        label: "Una agencia",
        body: "No ofrece servicios creativos o de marketing. Crea soluciones estructurales.",
      },
      {
        label: "Una empresa de servicios",
        body: "No vende horas ni disponibilidad. Vende resultados y transformación.",
      },
    ],
  },

  // — 7 valores corporativos (de identidad institucional, descripciones largas oficiales)
  valores: {
    eyebrow: "Valores corporativos",
    headline: "Lo que guía cada decisión de Noventor.",
    items: [
      {
        n: "01",
        title: "Progreso con propósito",
        body:
          "Creemos que el verdadero progreso no se mide solo en crecimiento, sino en la capacidad de transformar realidades, abrir posibilidades y generar valor sostenible en las organizaciones y en su entorno.",
      },
      {
        n: "02",
        title: "Investigación antes que improvisación",
        body:
          "No construimos sobre intuiciones vacías ni decisiones apresuradas. Elegimos comprender antes de intervenir, porque las soluciones más valiosas nacen de una lectura profunda, rigurosa y consciente del problema.",
      },
      {
        n: "03",
        title: "Innovación con sentido",
        body:
          "Entendemos la innovación como un medio para transformar, no como un discurso decorativo. Toda idea, herramienta o desarrollo debe responder a una necesidad real y traducirse en utilidad, evolución y valor concreto.",
      },
      {
        n: "04",
        title: "Impacto que trasciende",
        body:
          "Nuestro trabajo solo cobra sentido cuando produce resultados que permanecen: organizaciones más fuertes, decisiones más inteligentes, operaciones más eficientes y caminos más sólidos hacia el futuro.",
      },
      {
        n: "05",
        title: "Comprender antes de resolver",
        body:
          "Sabemos que muchas decisiones fallan no por falta de capacidad, sino por una comprensión insuficiente del problema. Por eso elegimos profundizar, cuestionar y leer el contexto con claridad antes de proponer cualquier camino.",
      },
      {
        n: "06",
        title: "Hacer que las cosas ocurran",
        body:
          "Creemos que el valor no está únicamente en tener buenas ideas, sino en convertirlas en realidades que funcionen. Por eso asumimos la ejecución con responsabilidad, criterio y compromiso con el resultado.",
      },
      {
        n: "07",
        title: "Adaptabilidad estratégica",
        body:
          "Sabemos que no existen fórmulas universales para desafíos distintos. Por eso nos movemos con inteligencia entre contextos, sectores y realidades, ajustando el enfoque sin perder claridad en el propósito ni firmeza en el resultado.",
      },
    ],
  },

  // — Ciclo de 6 fases (origen: 02-copy/04-como-trabaja.md)
  // Migrado desde /enfoque (Sprint A · 2026-04-27). El campo `brief` se deriva
  // de la primera oración de `body` para alimentar el preview de cada fase.
  ciclo: {
    eyebrow: "Cómo trabajamos",
    headline: "Un proceso diseñado para que los resultados no dependan del azar.",
    subtitle:
      "Cada solución de Noventor nace del mismo ciclo. No es un framework teórico — es cómo operamos en cada proyecto, en cada sector.",
    helper:
      "Toca cada fase para ver el detalle. Cada paso fundamenta al siguiente.",
    closer:
      "Este ciclo no es lineal ni rígido. Se adapta a cada contexto. Pero los principios no cambian: comprender antes de actuar, ejecutar con precisión, verificar el impacto.",
    steps: [
      {
        n: "01",
        title: "Observar",
        brief: "Analizamos el sector. Identificamos patrones, fricciones, puntos de quiebre.",
        body:
          "Analizamos el sector. Identificamos patrones, fricciones, puntos de quiebre. Buscamos problemáticas reales, no oportunidades de negocio.",
      },
      {
        n: "02",
        title: "Investigar",
        brief: "Profundizamos en la problemática.",
        body:
          "Profundizamos en la problemática. Contexto, variables, restricciones, intentos previos. No avanzamos hasta comprender.",
      },
      {
        n: "03",
        title: "Diagnosticar",
        brief: "Separamos síntomas de causas.",
        body:
          "Separamos síntomas de causas. Definimos con precisión qué necesita cambiar y por qué. El diagnóstico determina todo lo que sigue.",
      },
      {
        n: "04",
        title: "Diseñar",
        brief: "Creamos la solución.",
        body:
          "Creamos la solución. Estratégica cuando el problema es de enfoque. Tecnológica cuando requiere escala. Siempre adaptada al contexto real.",
      },
      {
        n: "05",
        title: "Ejecutar",
        brief: "Construimos. Implementamos.",
        body:
          "Construimos. Implementamos. No entregamos un plan — entregamos una solución funcionando. Donde la mayoría falla, Noventor empieza lo importante.",
      },
      {
        n: "06",
        title: "Verificar",
        brief: "¿El problema se resolvió? ¿El impacto es medible?",
        body:
          "¿El problema se resolvió? ¿El impacto es medible? Si la respuesta es no, el ciclo continúa. No declaramos victoria hasta que el progreso sea verificable.",
      },
    ],
  },

  // — Tono editorial (de 01-context/base-conceptual.md § El tono de Noventor)
  tono: {
    eyebrow: "Cómo hablamos",
    headline: "Noventor habla con autoridad, claridad, sobriedad, convicción y respeto.",
    items: [
      { label: "Autoridad",  body: "Sabe lo que dice porque investigó antes de hablar." },
      { label: "Claridad",   body: "No usa jerga innecesaria. Dice lo que hace y hace lo que dice." },
      { label: "Sobriedad",  body: "No exagera, no infla, no promete de más." },
      { label: "Convicción", body: "No duda de su enfoque. Lo fundamenta y lo ejecuta." },
      { label: "Respeto",    body: "No menosprecia a la competencia ni al mercado. Simplemente opera diferente." },
    ],
  },

  // ════════════════════════════════════════════════════════════════════
  // PROVISIONAL — propuestas mías sin fuente documental.
  // El usuario y su socio deben validarlas o reescribirlas.
  // ════════════════════════════════════════════════════════════════════

  equipo: {
    provisional: true,
    eyebrow: "Equipo",
    headline: "Las personas detrás de Noventor.",
    body:
      "Noventor opera con un equipo reducido y enfocado: socios fundadores con responsabilidad sobre estrategia, investigación y ejecución; colaboradores especializados que se incorporan según el problema lo requiera. Sin estructura inflada. Sin overhead innecesario.",
    nota: "Esta sección es propuesta provisional. Pendiente: nombres, roles y bios oficiales de los socios.",
  },

  historia: {
    provisional: true,
    eyebrow: "Historia",
    headline: "De dónde viene Noventor.",
    body:
      "Noventor nace de la observación de un patrón repetido en empresas y sectores: las soluciones disponibles rara vez resuelven el problema real. Surgen como respuesta a esa brecha — una empresa diseñada para investigar antes de proponer y ejecutar antes de declarar resultado.",
    nota: "Esta sección es propuesta provisional. Pendiente: año de fundación, fundadores, hito narrativo definitivo.",
  },
} as const;
