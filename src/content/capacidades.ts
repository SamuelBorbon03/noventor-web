/**
 * Página /capacidades — «El Expediente con Lámina».
 *
 * Cinco capacidades presentadas como un documento institucional, no como un
 * catálogo de servicios. La identidad la sostiene la FIRMA (cornisa, folio en
 * degradado oro, lema en Playfair sobre el nombre técnico); la diferencia la
 * produce la PARTITURA: ninguna medida de columna, margen, tamaño de folio,
 * formato de lista ni eje de lectura se repite en secuencia.
 *
 * ⚠️ La partitura vive AQUÍ y no dispersa en el JSX a propósito: si alguien
 * iguala las cinco composiciones «para que quede parejo», la sección se
 * convierte en cinco párrafos idénticos y pierde todo su sentido. Cualquier
 * cambio de layout se audita contra esta tabla.
 *
 * Copy literal del brief del cliente (2026-08-04). Único ajuste acordado:
 * «Software a medida» → «Soluciones a la medida», para no dar a entender que
 * Noventor solo construye software.
 */

export type Capacidad = {
  /** Numeral de dos dígitos. Es el folio y el ancla visual del bloque. */
  readonly n: string;
  /** Ancla de URL. La lámina y el sumario enlazan aquí. */
  readonly id: string;
  /** Etiqueta corta para los pies de la lámina. */
  readonly corto: string;
  /** Frase de convicción. SIEMPRE por encima del nombre técnico. */
  readonly lema: string;
  /** Nombre técnico. SIEMPRE debajo del lema y a menor tamaño. */
  readonly tecnico: string;
  /** Uno o dos párrafos. Texto del brief, sin reescribir. */
  readonly cuerpo: readonly string[];
  /** Los ítems de «¿Cómo lo hacemos?». */
  readonly items: readonly string[];
  /** Pie de la figura recortada de la lámina. */
  readonly figura: string;
  /** Formato de la sublista — nunca se repite en secuencia. */
  readonly lista: "corrido" | "indice" | "centrado" | "doble" | "escalera";
};

export const capacidades = {
  hero: {
    eyebrow: "Capacidades",
    headline: "¿Cómo ayudamos a las organizaciones?",
    subtitle:
      "Cada organización enfrenta desafíos diferentes. Por eso combinamos estrategia, tecnología y conocimiento para diseñar soluciones alineadas con la realidad de cada empresa o institución.",
    registro: "Noventor · Capacidades · 01–05",
  },

  sumario: {
    eyebrow: "Sumario",
  },

  lamina: {
    eyebrow: "Lámina I · El sistema completo",
    alt: "Esquema del sistema Noventor en cinco regiones: comprender, diseñar, automatizar, conectar y desarrollar capacidades.",
    leyenda: [
      {
        titulo: "Línea sólida",
        body: "El recorrido que Noventor construye e implementa dentro de la organización.",
      },
      {
        titulo: "Línea punteada",
        body: "Lo que la organización ya tiene: sistemas, datos y procesos que se integran sin reemplazarse.",
      },
      {
        titulo: "Nodo",
        body: "Un punto donde la organización decide con criterio en lugar de improvisar.",
      },
      {
        titulo: "Trazo abierto",
        body: "La capacidad continúa después del proyecto: la organización opera sin Noventor dentro.",
      },
    ],
  },

  items: [
    {
      n: "01",
      id: "comprender",
      corto: "Comprender",
      lema: "Comprender antes de construir.",
      tecnico: "Consultoría estratégica",
      cuerpo: [
        "Las mejores decisiones tecnológicas no comienzan con una plataforma. Comienzan entendiendo el contexto, los procesos y los desafíos de cada organización.",
        "Acompañamos a empresas e instituciones en la definición de estrategias que convierten la tecnología en una herramienta para generar impacto real.",
      ],
      items: [
        "Diagnóstico organizacional",
        "Transformación digital",
        "Optimización de procesos",
        "Arquitectura de soluciones",
        "Estrategia tecnológica",
      ],
      figura: "Fig. 01 · Del contexto disperso a las causas que importan.",
      lista: "corrido",
    },
    {
      n: "02",
      id: "disenar",
      corto: "Diseñar",
      lema: "Diseñar con propósito.",
      tecnico: "Soluciones digitales",
      cuerpo: [
        "Diseñamos y desarrollamos tecnología alineada con la realidad de cada organización, priorizando escalabilidad, experiencia de usuario e integración.",
      ],
      items: [
        "Soluciones a la medida",
        "Plataformas web",
        "Sistemas empresariales",
        "Productos SaaS",
        "Integraciones",
      ],
      figura: "Fig. 02 · Un módulo construido. Tres previstos. Cada uno cuando toca.",
      lista: "indice",
    },
    {
      n: "03",
      id: "automatizar",
      corto: "Automatizar",
      lema: "Automatizar con criterio.",
      tecnico: "Inteligencia artificial y automatización",
      cuerpo: [
        "Implementamos soluciones que optimizan procesos, fortalecen la toma de decisiones y permiten que las personas concentren su tiempo en actividades de mayor valor.",
      ],
      items: [
        "Agentes IA",
        "Automatización de procesos",
        "Integraciones",
        "Asistentes inteligentes",
        "Procesamiento documental",
      ],
      figura: "Fig. 03 · Cuatro puntos, un ciclo. Lo repetitivo gira solo.",
      lista: "centrado",
    },
    {
      n: "04",
      id: "conectar",
      corto: "Conectar",
      lema: "Conectar para decidir.",
      tecnico: "Datos e información",
      cuerpo: [
        "Integramos información y desarrollamos herramientas analíticas que convierten los datos en conocimiento útil para la toma de decisiones.",
      ],
      items: [
        "Dashboards",
        "Business Intelligence",
        "Centralización de información",
        "Reportes ejecutivos",
        "Integración de datos",
      ],
      figura: "Fig. 04 · Varias fuentes. Un punto. Una decisión.",
      lista: "doble",
    },
    {
      n: "05",
      id: "desarrollar",
      corto: "Desarrollar",
      lema: "Desarrollar capacidades.",
      tecnico: "Formación y capacitación",
      cuerpo: [
        "Diseñamos procesos de formación para que las personas y las organizaciones aprovechen el verdadero potencial de la tecnología.",
      ],
      items: [
        "Capacitación institucional",
        "Formación en inteligencia artificial",
        "Automatización",
        "Herramientas digitales",
        "Talleres y conferencias",
      ],
      figura: "Fig. 05 · La única línea que sale de la lámina y sigue subiendo.",
      lista: "escalera",
    },
  ] as const satisfies readonly Capacidad[],

  cierre: {
    eyebrow: "Cierre",
    headline: "Cada desafío tiene su propia forma.",
    cuerpo: [
      "Estas cinco capacidades son las formas en que Noventor genera valor con más frecuencia, pero no agotan lo que una organización puede necesitar.",
      "Cuando un desafío pide un enfoque propio, lo diseñamos. Empezamos por entenderlo, y desde ahí construimos la solución que ese caso concreto exige.",
    ],
    remate: "Si tienes un desafío en tu organización, conversemos sobre él.",
    cta: { label: "Hablar con nosotros", href: "/contacto" },
    nota: "Respondemos en menos de 48 horas, con preguntas concretas.",
  },
} as const;
