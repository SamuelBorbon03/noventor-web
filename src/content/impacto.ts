/**
 * Página /impacto — Sectores donde Noventor opera.
 * Fuentes: 02-copy/05-areas-de-impacto.md, 01-context/relacion-marcas.md.
 *
 * Sector activo (Educación + Aulentra) extraído literal de los docs.
 * "Próximos sectores" mantiene la postura editorial oficial: no se anuncian
 * sectores futuros hasta que la investigación esté completa.
 */

export const impacto = {
  hero: {
    eyebrow: "Áreas de impacto",
    headline: "Donde hay una problemática real, hay una oportunidad de transformación.",
    subtitle:
      "Noventor investiga sectores donde el progreso está frenado por problemáticas estructurales. Cuando la investigación confirma que hay una solución viable, la construimos.",
  },

  // — Sector activo: Educación / Aulentra (de 02-copy/05-areas-de-impacto.md)
  sectorActivo: {
    eyebrow: "Sector activo",
    nombre: "Educación",
    estado: "Activo · Aulentra en operación",

    problematica: {
      label: "La problemática",
      body:
        "Las instituciones educativas operan con herramientas desconectadas que no resuelven el problema de fondo. Hay plataformas para notas, otras para asistencia, otras para comunicación. Pero ninguna organiza la operación completa como un sistema coherente.",
      consequence:
        "El resultado: duplicación de esfuerzo, información fragmentada, decisiones a ciegas, operaciones que dependen de hojas de cálculo y memorias individuales.",
    },

    investigacion: {
      label: "La investigación",
      body:
        "Noventor investigó cómo operan las instituciones educativas en Latinoamérica. No desde la perspectiva del edtech — desde la perspectiva de la operación institucional. ¿Qué falla? ¿Por qué falla? ¿Qué necesita cambiar para que funcione como sistema?",
    },

    solucion: {
      label: "La solución",
      brand: "Aulentra",
      tagline: "Sistema operativo académico",
      body:
        "Un sistema operativo académico que organiza la operación completa de una institución educativa en capas coherentes: estructura, personas, operación, horarios y visibilidad.",
      claim: "Aulentra no es otra plataforma educativa. Es la estructura que hace que todo lo demás funcione.",
      cta: { label: "Conocer Aulentra", href: "#" }, // href pendiente — usuario definirá routing
    },
  },

  // — Próximos sectores (postura oficial de los docs)
  proximos: {
    eyebrow: "Próximos sectores",
    body:
      "Noventor no anuncia sectores futuros hasta que la investigación esté completa. Lo que sí sabemos: donde hay una problemática estructural que frena el progreso de un sector, Noventor estará investigando.",
  },

  // — Cierre (de 02-copy/05-areas-de-impacto.md)
  cierre:
    "Cada marca de Noventor nace del mismo proceso: observar, investigar, diagnosticar, diseñar, ejecutar, verificar. Aulentra es la primera prueba. No será la última.",
} as const;
