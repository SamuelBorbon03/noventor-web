---
name: Auditoría propuestas top-tier 2026-04-27 (post-Sprint B)
description: Segunda auditoría visual exhaustiva post-Sprint B verde; cuantificación sistémica + 4 paquetes de propuestas + bloqueantes go-live
type: project
---

Documento entregado en `E:\NOVENTOR\AULENTRA\Pagina Web\Auditorias\lead-product-designer_propuestas_2026-04-27.md`.

**Why:** Samuel pidió revisión visual end-to-end post Sprint B verde antes de conectar herramienta externa. El brief incluyó 3 sub-tareas (recorrido por ruta, material recuperable de carpetas, propuestas top-tier).

**Hallazgos sistémicos cuantificados (vs auditoría inicial):**
- `text-[Npx]` magic numbers Aulentra: 28 → **39** (subió, no bajó)
- `text-[Npx]` Noventor: **58**
- `tracking-[arbitrary]` Aulentra: 7 valores → **67 ocurrencias**
- Opacidades textuales inline: 18 → **74 Aulentra / 228 Noventor**
- Reimplementaciones gradient horizon-soft: **11 ocurrencias**

**3 bugs críticos detectados:**
1. **Nav `/producto` tiene 5 entradas → 1 destino**. Producto > Qué es / Cómo funciona / Capacidades + Soluciones > Instituciones / Formadores todos llevan a /producto. Anchors `#como-funciona` y `#capacidades` no existen como ids en el DOM.
2. **Headline `/sobre` duplicado con afirmación dominante home Aulentra**: `"Aulentra no cambia lo que haces. Cambia cómo funciona."` aparece literal en ambas. Bloqueante de coherencia.
3. **Form `/contacto` Noventor sin state React**: inputs decorativos sin onChange, sin validación, sin loading, sin error visual. Rule violation 6+7.

**Hallazgo nuevo no mapeado en Sprint B-1:** emojis `🏫👨‍🏫👥📊🔐🌍` en `/herramientas/page.tsx` líneas 158-163 (no en AulentraMockupFormador como decía el brief inicial — esos archivos no existen). Más unicode `✓` línea 108 y `·` placeholder en cards "En investigación".

**4 paquetes propuestos:**
- **A · Tejido** (3-4 días, ALTO impacto): tokens tipográficos + semánticos opacidad + Input/Field + Icon Lucide + Spinner + SectionWrapper variants + bug nav.
- **B · Optical adjustments** (2 días): dot-error → AlertCircle, clamp() sigilos, prefers-reduced-motion, refactor /contacto, gradient duplicaciones.
- **C · Elevación visual** (1 semana): banner sticky progreso /acceso, sigilos en home, /instituciones+/formadores, EcosystemVisual real, master_board en /sobre, footer 4ta col.
- **D · Refinamiento** (acumulado): Reveal threshold, hover lift armonizado, focus rings, microcopy.

**Recomendación fuerte:** A completo antes de cualquier C. C sin A reproduce los bugs en superficie nueva.

**10 decisiones pendientes Samuel** listadas en sección 7 del documento (tokens nuevos, sistema iconográfico Lucide vs Phosphor, opciones nav /producto 1/2/3, brand kit JSON vs web fuente de verdad, etc.).

**How to apply:**
- Si Samuel pide "qué hago primero": Paquete A. No negociable.
- Si Samuel pide rediseño nuevo antes de cerrar A: rechazar y argumentar (rediseño se re-rompe sin sistema base).
- Si Samuel decide ejecutar C antes que A: documentar el costo (cada nueva pantalla reproduce los bugs sistémicos).
- Bug nav `/producto` y form `/contacto` Noventor son **bloqueantes de go-live**. No se conecta herramienta externa con esto público.
- Material recuperable más relevante: `aulentra_brand_tokens.json` y `noventor_brand_tokens.json` como **fuente de verdad** del sistema; `aulentra_master_board_aprobado.png` como activo de marca no incorporado en web.
