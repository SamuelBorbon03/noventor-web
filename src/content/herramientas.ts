/**
 * Página /herramientas — Bloques de contenido editorial.
 *
 * Este archivo aloja el contenido textual estructurado de la página de
 * herramientas. El detalle de cada herramienta sigue hardcoded en
 * `app/herramientas/page.tsx` por ahora.
 *
 * Migración Sprint A (2026-04-27): el bloque "Modelo Noventor → Marca"
 * proviene de la antigua /soluciones (content/soluciones.ts). Copy literal
 * extraído de 01-context/relacion-marcas.md.
 */

export const herramientas = {
  // — El modelo Noventor → Marca (origen: 01-context/relacion-marcas.md)
  modeloMarca: {
    eyebrow: "El modelo",
    headline: "De problemática sectorial a marca operativa.",
    subtitle:
      "Noventor no vende un solo producto. Noventor identifica problemáticas en sectores específicos y crea marcas especializadas para resolverlas.",
    pasos: [
      "Problemática sectorial detectada",
      "Investigación profunda del sector",
      "Diseño de solución integral",
      "Creación de marca especializada",
      "Ejecución, lanzamiento, operación",
    ],
  },
} as const;
