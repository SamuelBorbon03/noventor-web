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
    // Matizado 2026-08-04: de negar la categoría a describir cómo NO se trabaja.
    // La negación categórica entraba en contradicción visible con /capacidades.
    headline: "Noventor no trabaja como una agencia, ni como una consultora, ni como una software factory.",
    quees:
      "Noventor es una empresa de progreso empresarial que utiliza investigación, innovación y tecnología como instrumentos para resolver problemáticas reales en sectores que necesitan transformación.",
    queNoEs: [
      {
        label: "Una software factory",
        body: "No construye lo que le piden sin entender por qué. Construye lo que el diagnóstico demuestra que hace falta.",
      },
      {
        label: "Una consultora",
        body: "No entrega diagnósticos para que otros ejecuten. Noventor diagnostica y también ejecuta.",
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
    provisional: false,
    eyebrow: "Equipo",
    headline: "Las personas detrás de Noventor.",
    body:
      "Noventor opera con un equipo reducido y enfocado: tres socios fundadores con responsabilidad directa sobre estrategia, producto y operación, y colaboradores especializados que se incorporan según el problema lo requiera. Sin estructura inflada. Sin overhead innecesario.",
    miembros: [
      {
        nombre: "Miguel Angel Higuera Duque",
        rol: "CEO · Estrategia y negocio",
        foto: "/equipo/miguel-higuera.jpg",
        position: "center 25%",
        scale: 1,
        origin: "center 25%",
        bio: "Ingeniero de sistemas y administrador de empresas, con MBA y especialización en finanzas. Más de 9 años liderando transformación digital, analítica e inteligencia artificial en organizaciones de gran escala. Dirige la estrategia corporativa, financiera y de negocio.",
      },
      {
        nombre: "Samuel Felipe Muñoz Borbón",
        rol: "CPO · Producto y tecnología",
        foto: "/equipo/samuel-munoz.jpg",
        position: "center top",
        scale: 1.38,
        origin: "center 8%",
        bio: "Profesional y docente enfocado en el diseño y desarrollo de productos digitales. Concibe y construye las plataformas del ecosistema junto a sus socios; lidera la estrategia de producto, la arquitectura funcional y el desarrollo técnico, con foco en IA y experiencia de usuario.",
      },
      {
        nombre: "Ingrid Muñoz Rubio",
        rol: "COO · Operación",
        foto: "/equipo/ingrid-munoz.jpg",
        position: "55% 35%",
        scale: 1.12,
        origin: "55% 30%",
        bio: "Especialista en gestión administrativa, operación empresarial y relacionamiento con clientes. Lidera la operación de Noventor: coordinación, procesos internos, seguimiento de clientes y el aseguramiento de la calidad en cada proyecto.",
      },
    ],
  },

  historia: {
    provisional: false,
    eyebrow: "Historia",
    headline: "El problema que dio origen a Noventor.",
    parrafos: [
      {
        destacar: false,
        texto:
          "Durante años vimos repetirse la misma historia en organizaciones de distintos sectores. Cuando aparecía un desafío importante, la respuesta casi siempre era la misma: adquirir una nueva plataforma, contratar otro software o iniciar un proyecto tecnológico.",
      },
      {
        destacar: false,
        texto:
          "Sin embargo, el problema rara vez estaba en la ausencia de herramientas. Estaba en la falta de comprensión del sistema que esas herramientas debían resolver.",
      },
      {
        destacar: false,
        texto:
          "Los procesos seguían siendo complejos, la información permanecía fragmentada y la tecnología terminaba adaptándose a las limitaciones de la organización, en lugar de ayudar a transformarla.",
      },
      { destacar: true, texto: "Noventor nace para romper ese ciclo." },
      {
        destacar: false,
        texto:
          "Creemos que la tecnología solo genera valor cuando es consecuencia de entender profundamente un problema, no cuando se convierte en el punto de partida. Por eso investigamos antes de proponer, diseñamos antes de desarrollar y construimos soluciones que responden a la realidad de cada organización, no a una plantilla predefinida.",
      },
      {
        destacar: true,
        texto:
          "No construimos software por construir. Diseñamos sistemas capaces de evolucionar junto con las organizaciones que los utilizan.",
      },
    ],
  },
} as const;
