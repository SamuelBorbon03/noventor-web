---
name: Sprint B-2 specs 2026-04-27
description: Specs literales entregadas a Frontend para Sprint B-2 Aulentra (filtro Aulentra-only)
type: project
---

Entregado 2026-04-27 como respuesta directa al usuario (no archivo .md). Filtro Aulentra-only aplicado. Roles cerrados en español. Wordmark mantiene SVG (no migrar a PNG).

**Why:** Samuel pidió tablas comparativas literales ANTES vs DESPUÉS con valores exactos (px, tokens, hex, clases Tailwind), no propuestas abstractas.

**How to apply:** revisar este sprint antes de proponer nuevas iteraciones para no duplicar trabajo. Coordinar con Narrative en A7 (decisión NAV-A vs NAV-B). Coordinar con Frontend para no cruzar refactor arquitectónico.

## Propuestas entregadas (12 paquetes)

- **A1** · 15 tokens tipográficos nuevos (`numeral-xl`, `chapter-d`, `tagline`, etc.) → reemplazan 39 magic numbers `text-[Npx]`. Spec literal en `tailwind.config.ts`.
- **A2** · 5 niveles texto semánticos (`--text-strong/default/muted/subtle/faint`) → reemplazan opacidades inline `text-fg/65`, `text-fg-soft/30`, etc.
- **A3** · `<Input>` + `<Field>` + `<FormError>` + `<FormHint>` componentes canónicos. API TypeScript completa. 7 call sites a migrar.
- **A4** · `<Icon>` Lucide con whitelist (6 íconos: alert-circle, alert-triangle, arrow-left, arrow-right, check, info). `lucide-react ^0.454.0` a `package.json`. 19 reemplazos.
- **A5** · `<Spinner>` unificado. 5 SVG inline a migrar.
- **A6** · `SectionWrapper` extendido con `flush` (py-0), `xs` (py-4 md:py-6) y `2xl` (py-24 md:py-32). Elimina 4 `!important` del home.
- **A7** · Bug nav `/producto`: NAV-A propuesto (1 item Producto + 3 Empresa, eliminar grupo Soluciones). Lógica condicional dropdown vs link plano.
- **B1** · 4 ocurrencias `●` rojo → `<AlertCircle size={12}>` (absorbido en A3+A4).
- **B2** · `clamp()` en sigilos `/acceso/[slug]`: `fontSize: clamp(180px,22vw,360px)` en iniciales tenant. Wrappers a `clamp(380px,32vw,640px)`.
- **B3** · Hook `usePrefersReducedMotion()` + aplicación en `RecognizingView`, `EnteringView` y redirect 850ms.
- **B5** · 4 nuevos backgroundImage tokens: `horizon-gradient-h-soft`, `horizon-gradient-h-soft-50`, `horizon-gradient-h-wordmark`, `horizon-fade-h`. 11 lugares migran.
- **B7** · Numerales Capabilities: `translate-y-[2px]` para optical alignment.
- **Watermark Provisional** · sin acción adicional Sprint B-2 (cerrado en B-1).
- **Material recuperable** · sync de `aulentra_brand_tokens.json` ↔ `tailwind.config.ts`, inserción de master_board en `/sobre` o `/producto`, formalización STYLE.md dev.

## Esfuerzo total Sprint B-2

~14-19h para los 12 paquetes. Orden recomendado: A7 → A4 → B1 → A5 → A3 → A6 → A1 → A2 → B5 → B7 → B2 → B3.

## Decisiones cerradas

- Whitelist `<Icon>` explícita (no abrir Lucide entero).
- Override `trackOpacity={0.35}` en spinner login institucional es consciente (botón fondo brand color saturado).
- Eliminar grupo "Soluciones" del nav hasta que existan páginas reales.
- Componente `<Field>` debe soportar `as="textarea"` para el caso `/solicitar-acceso` (mensaje opcional).
