---
name: Inventario auditoría inicial 2026-04-27
description: Ubicaciones, formatos y firmas de los 4 entregables de la primera ronda de auditorías; pdftotext disponible para extraer PDFs
type: reference
---

Carpeta canónica de auditorías: `E:/NOVENTOR/AULENTRA/Pagina Web/Auditorias/`

Entregables ronda inicial 2026-04-27:
- `lead-product-designer_auditoria_inicial_2026-04-27.md` (~13k palabras, MD; deuda PDF declarada y aceptada)
- `senior-qa-ux-auditor_auditoria_inicial_2026-04-27.pdf` (PDF nativo, 25 hallazgos numerados, sin HTML companion)
- `frontend-architect_auditoria_inicial_2026-04-27.md` (MD; deuda PDF declarada y aceptada)
- `product-narrative-architect_auditoria_inicial_2026-04-27.pdf` + `.html` (HTML regenerable es la fuente; PDF derivado)

**Para leer PDFs sin HTML companion:** `pdftotext -layout <input.pdf> <output.txt>` está disponible en MinGW (`/mingw64/bin/pdftotext`). Output ~768 líneas para el QA. Acentos llegan como `�` por encoding pero el contenido sigue legible.

**Patrón de naming a respetar para futuras auditorías:** `<agent-slug>_<tipo>_<fecha-iso>.<ext>`.
