/**
 * Página /enfoque — Metodología en profundidad.
 * Fuentes: 02-copy/03-enfoque.md, 02-copy/04-como-trabaja.md,
 *          01-context/documento-maestro.md (§ 5 concepto, § 7 principios).
 *
 * Todo el contenido es EXTRAÍDO de la documentación oficial.
 * No hay propuestas propias en esta página.
 */

export const enfoque = {
  hero: {
    eyebrow: "Cómo pensamos",
    headline: "No empezamos por la solución. Empezamos por el problema.",
    subtitle:
      "Noventor existe porque la mayoría de soluciones fallan en el mismo punto: se construyen sin comprender lo que intentan resolver.",
  },

  // — Tres pilares (de 02-copy/03-enfoque.md)
  pilares: {
    eyebrow: "Tres pilares",
    headline: "Progreso, investigación y solución.",
    closer: "Sin uno, los otros dos no funcionan.",
    items: [
      {
        label: "Progreso",
        meaning: "La dirección.",
        body:
          "Todo lo que hacemos apunta a avanzar. No buscamos movimiento — buscamos avance real. Progreso que transforma situaciones concretas y genera valor que se sostiene en el tiempo.",
        without: "Hay movimiento sin rumbo.",
      },
      {
        label: "Investigación",
        meaning: "El método.",
        body:
          "Antes de proponer, investigamos. Antes de diseñar, comprendemos. Antes de ejecutar, diagnosticamos. La investigación es lo que distingue a Noventor de la improvisación.",
        without: "Hay acción sin fundamento.",
      },
      {
        label: "Solución",
        meaning: "El resultado.",
        body:
          "No documentos. No recomendaciones. Soluciones que funcionan, que se implementan, que resuelven el problema para el que fueron creadas.",
        without: "Hay análisis sin impacto.",
      },
    ],
  },

  // — Ciclo de 6 fases (de 02-copy/04-como-trabaja.md)
  ciclo: {
    eyebrow: "El ciclo",
    headline: "Un proceso diseñado para que los resultados no dependan del azar.",
    subtitle:
      "Cada solución de Noventor nace del mismo ciclo. No es un framework teórico — es cómo operamos en cada proyecto, en cada sector.",
    closer:
      "Este ciclo no es lineal ni rígido. Se adapta a cada contexto. Pero los principios no cambian: comprender antes de actuar, ejecutar con precisión, verificar el impacto.",
    steps: [
      {
        n: "01",
        title: "Observar",
        body:
          "Analizamos el sector. Identificamos patrones, fricciones, puntos de quiebre. Buscamos problemáticas reales, no oportunidades de negocio.",
      },
      {
        n: "02",
        title: "Investigar",
        body:
          "Profundizamos en la problemática. Contexto, variables, restricciones, intentos previos. No avanzamos hasta comprender.",
      },
      {
        n: "03",
        title: "Diagnosticar",
        body:
          "Separamos síntomas de causas. Definimos con precisión qué necesita cambiar y por qué. El diagnóstico determina todo lo que sigue.",
      },
      {
        n: "04",
        title: "Diseñar",
        body:
          "Creamos la solución. Estratégica cuando el problema es de enfoque. Tecnológica cuando requiere escala. Siempre adaptada al contexto real.",
      },
      {
        n: "05",
        title: "Ejecutar",
        body:
          "Construimos. Implementamos. No entregamos un plan — entregamos una solución funcionando. Donde la mayoría falla, Noventor empieza lo importante.",
      },
      {
        n: "06",
        title: "Verificar",
        body:
          "¿El problema se resolvió? ¿El impacto es medible? Si la respuesta es no, el ciclo continúa. No declaramos victoria hasta que el progreso sea verificable.",
      },
    ],
  },

  // — Principios de actuación (de 01-context/documento-maestro.md § 7)
  principios: {
    eyebrow: "Principios de actuación",
    headline: "Criterios operativos, no aspiraciones.",
    subtitle:
      "Estos principios no son frases para una pared. Son los criterios con los que Noventor decide qué proyectos toma, cómo los ejecuta y cuándo declara que un trabajo está terminado.",
    items: [
      {
        title: "Todo gran resultado comienza por una comprensión profunda del problema.",
        body:
          "No hay atajos. El diagnóstico superficial produce soluciones superficiales. Noventor invierte el tiempo necesario en comprender antes de proponer.",
      },
      {
        title: "La tecnología solo transforma cuando está al servicio de un propósito claro.",
        body:
          "La tecnología es medio, nunca fin. Si no hay un problema claro que resolver, la tecnología sobra. Si hay un problema claro, la tecnología se convierte en el vehículo de la transformación.",
      },
      {
        title: "La innovación debe ser útil y generar valor medible.",
        body:
          "Innovar sin medir es experimentar sin rumbo. Toda innovación de Noventor tiene un indicador de valor. Si no se puede medir, no se ha definido bien.",
      },
      {
        title: "El progreso real se refleja en resultados sostenibles.",
        body:
          "No basta con entregar. Hay que verificar que el resultado persiste. El seguimiento post-entrega no es un extra — es parte del compromiso.",
      },
      {
        title: "Las empresas necesitan aliados, no proveedores.",
        body:
          "Un proveedor entrega lo que le piden. Un aliado entiende lo que necesitan. Noventor no ejecuta órdenes — comprende contextos, propone soluciones y se compromete con el resultado.",
      },
      {
        title: "El impacto empresarial debe convivir con impacto positivo.",
        body:
          "La rentabilidad sin responsabilidad es cortoplacismo. Noventor busca soluciones donde el beneficio empresarial y el beneficio social no compiten — se refuerzan.",
      },
      {
        title: "Cada problema es una oportunidad de transformación.",
        body:
          "Donde otros ven obstáculos, Noventor ve materia prima. Cada problemática es el punto de partida de algo mejor. Esta mentalidad no es optimismo ingenuo — es método.",
      },
    ],
  },
} as const;
