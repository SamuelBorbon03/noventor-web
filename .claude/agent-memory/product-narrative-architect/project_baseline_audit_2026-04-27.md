---
name: Auditoría narrativa inicial · baseline 2026-04-27
description: Diagnóstico estructural de las dos webs vivas. Define la línea base sobre la que se mide cualquier cambio narrativo posterior.
type: project
---

Entregado el PDF de auditoría inicial en `E:\NOVENTOR\AULENTRA\Pagina Web\Auditorias\product-narrative-architect_auditoria_inicial_2026-04-27.pdf`.

**Why:** primer entregable obligatorio del agente; queda como referencia para validar si futuras decisiones narrativas resuelven o agravan los problemas diagnosticados.

**How to apply:** antes de proponer cambios de información en cualquier ruta, contrastar con la priorización de 3 olas del PDF. Ola 01 (cierre arquitectura) debe estar cerrada antes de tocar Ola 02 (reasignación narrativa) o Ola 03 (refinamiento editorial).

Hallazgos críticos sin resolver al cierre de la auditoría:
- Noventor tiene 4 rutas huérfanas (`/enfoque`, `/soluciones`, `/impacto`, `/soporte`) con contenido vivo no expuesto en nav
- Noventor tiene dos formularios redundantes (`/contacto` y `/soporte`)
- Aulentra `/producto` y `/sobre` repiten la afirmación "qué es Aulentra" que ya está plantada en el home
- Aulentra nav grupo "Soluciones" tiene 2 items con destino idéntico (ambos a `/producto`)
- `content/landing.ts` Aulentra es deuda muerta (esquema obsoleto no consumido por el home actual)
