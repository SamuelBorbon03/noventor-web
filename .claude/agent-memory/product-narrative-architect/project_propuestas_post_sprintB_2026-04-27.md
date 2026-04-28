---
name: Propuestas narrativas post-Sprint B · 2026-04-27
description: Auditoría profunda + propuestas top-tier; resuelve duplicación nav Aulentra y bloquea Sprint C en 5 decisiones de Samuel.
type: project
---

Entregado el PDF en `E:\NOVENTOR\AULENTRA\Pagina Web\Auditorias\product-narrative-architect_propuestas_2026-04-27.pdf` (script: `Pagina Web - Aulentra/GENERADOR DE PDF/generate-narrative-propuestas-2026-04-27.js`).

**Why:** Samuel detectó 5 ítems del nav Aulentra apuntando al mismo destino. La auditoría inicial lo había marcado para Sprint E pero se aceleró. Este documento entrega re-arquitectura concreta + 12 propuestas top-tier + resolución de sub-tareas absorbidas.

**How to apply:** antes de tocar cualquier ruta o el nav, validar las 5 decisiones del documento con Samuel. Sin esas decisiones cerradas, Sprint C no puede ejecutar.

Hallazgos críticos confirmados:
- Aulentra nav: 8 ítems / 4 destinos reales / 5 ítems duplicados (3 al mismo /producto + 2 con anchors falsos como #como-funciona y #capacidades que NO existen)
- "Qué es Aulentra" plantado en 4 lugares simultáneos (home IdentityDeclaration + /producto intro + /sobre quees + label nav)
- Frase "No cambia lo que haces. Cambia cómo funciona." duplicada home + /sobre.ts línea 12
- Triada canónica "Estructura/Operación/Infraestructura no aplicación" definida en 02-copy/03-solucion.md NUNCA llegó a producción
- Sección Problema definida en 02-copy/02-problema.md NUNCA llegó a producción (/producto arranca por solución sin establecer problema)

Hallazgos cerrados desde la auditoría inicial (Sprint A los limpió):
- Las 4 rutas huérfanas Noventor (/enfoque, /soluciones, /impacto, /soporte) ya no existen — fueron consolidadas en /herramientas (modelo Noventor→Marca) y /nosotros (Ciclo)
- /soporte fue eliminada; /contacto coexistencia ya no es problema
- La memoria global todavía las menciona y debe sincronizarse

Re-arquitectura propuesta · dos opciones:
- NAV-A (mínimo viable, 0 páginas nuevas): elimina grupo Soluciones, mantiene Producto+Empresa con 6 ítems / 4 destinos reales
- NAV-B (versión completa, 2 páginas nuevas /instituciones + /formadores + reescritura /sobre): 8 ítems / 6 destinos reales

Recomendación: NAV-A inmediato en Sprint C, NAV-B en Sprint D si Samuel valida las dos audiencias separadas.

5 decisiones bloqueantes para Sprint C:
1. NAV-A vs NAV-B
2. Lugar canónico de la triada (home vs /producto)
3. Roles inglés (ADMIN/TEACHER/STUDENT/GUARDIAN) vs español
4. /recursos despublicar o cargar contenido
5. Reorganizar /nosotros Noventor en 4 bloques narrativos
