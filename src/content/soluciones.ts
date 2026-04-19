/**
 * Página /soluciones — Modelo Noventor → Marca + portfolio.
 * Fuentes: 01-context/relacion-marcas.md, 01-context/base-conceptual.md (§ El modelo de marcas).
 *
 * El modelo, los principios de la relación empresa-marca, los criterios para
 * crear una nueva marca y el case Aulentra son TODOS extraídos literal.
 */

export const soluciones = {
  hero: {
    eyebrow: "Soluciones de Noventor",
    headline: "Cada marca de Noventor nace de una problemática real.",
    subtitle:
      "Noventor no vende un solo producto. Noventor identifica problemáticas en sectores específicos y crea marcas especializadas para resolverlas.",
  },

  // — El modelo Noventor → Marca (de 01-context/relacion-marcas.md)
  modelo: {
    eyebrow: "El modelo",
    headline: "De problemática sectorial a marca operativa.",
    pasos: [
      "Problemática sectorial detectada",
      "Investigación profunda del sector",
      "Diseño de solución integral",
      "Creación de marca especializada",
      "Ejecución, lanzamiento, operación",
    ],
  },

  // — Principios de la relación empresa-marca
  principios: {
    eyebrow: "Principios",
    headline: "Cómo se relacionan Noventor y sus marcas.",
    items: [
      {
        title: "Herencia de filosofía, autonomía de identidad",
        body:
          "Cada marca hereda de Noventor sus valores, principios, estándar de calidad y compromiso con el impacto real. Cada marca define por sí misma su identidad visual, su tono, su propuesta de valor específica al sector.",
      },
      {
        title: "Una marca = un sector = una problemática",
        body:
          "Noventor no crea dos marcas para el mismo sector. Cada marca existe porque hay una problemática sectorial que justifica su existencia. Si no hay problemática real, no hay marca.",
      },
      {
        title: "Marca completa, no producto mínimo",
        body:
          "Las marcas de Noventor no son MVPs eternos ni experimentos de mercado. Son soluciones completas, diseñadas para resolver la problemática de forma estructural. Pueden evolucionar, pero nacen completas en su propósito.",
      },
    ],
  },

  // — Portfolio: Aulentra (real) + slots futuros
  portfolio: {
    eyebrow: "Portfolio",
    headline: "Marcas activas y próximas.",
    activas: [
      {
        nombre: "Aulentra",
        sector: "Educación institucional",
        tagline: "Sistema operativo académico",
        problematica:
          "Las instituciones educativas operan con herramientas desconectadas que no resuelven el problema de fondo: la falta de un sistema operativo académico que organice, conecte y estructure toda la operación institucional.",
        solucion:
          "Aulentra organiza la operación completa de una institución educativa en capas coherentes: estructura, personas, operación, horarios y visibilidad.",
        estado: "En operación",
        link: { label: "Conocer Aulentra", href: "#" }, // href pendiente — usuario definirá routing
      },
    ],
    futuras: {
      body:
        "Noventor no tiene un roadmap público de marcas. Las marcas se crean cuando la investigación identifica una problemática sectorial lo suficientemente profunda como para justificar una solución dedicada.",
    },
  },

  // — Criterios para crear una nueva marca (de 01-context/relacion-marcas.md)
  criterios: {
    eyebrow: "Criterios",
    headline: "Cuándo nace una nueva marca de Noventor.",
    items: [
      "Existe una problemática real y documentable en un sector específico.",
      "La problemática es estructural, no coyuntural — no desaparece sola.",
      "La solución requiere profundidad, no un feature dentro de otro producto.",
      "Noventor tiene o puede construir la capacidad para investigar, diseñar y ejecutar la solución.",
      "El impacto potencial justifica la inversión de crear una marca completa.",
    ],
  },
} as const;
