---
name: Sistema de tokens Aulentra y Noventor
description: Paletas, tipografía, easing, spacing oficiales de cada web y los puntos donde se rompen
type: reference
---

## Aulentra (Horizon Dark)
- **Tokens en:** `aulentra-web/tailwind.config.ts` + `src/app/globals.css`
- **Paleta:** bg `#151935`, bg-deep `#101328`, card `#1D2145`, elevated `#242852`. Primary `#A5B4FC`, accent `#7DD3FC`. Líneas `line-soft #1E2240`, line `#272B50`, line-strong `#363B68`.
- **Gradients:** `horizon-gradient` (saturado, CTAs) y `horizon-gradient-soft` (acentos).
- **Fonts:** Geist Sans / Mono + IBM Plex Serif (italic, momentos editoriales).
- **Escala tipo (oficial):** display 56 / h1 44 / h2 32 / h3 24 / body-l 20 / body 16 / small 14 / caption 12.
- **Logo:** SIEMPRE `/brand/aulentra_symbol_transparent.png` (no el RGB).

## Noventor (Obsidian premium)
- **Tokens en:** `noventor-web/tailwind.config.ts` + `src/app/globals.css`
- **Paleta:** obsidian `#090A0C`, ivory `#E9E2D5`, graphite `#1B1E25`. Oros `gold #D8C29C`, gold-deep `#B89D70`, gold-bright `#E5CE9F`. Surfaces `#14161C / #1E2128 / #2A2E38`.
- **Gradient:** `gold-gradient` único.
- **Fonts:** Inter + Playfair Display (italic puntual).
- **Escala tipo (oficial):** display 56 / h1 44 / h2 32 / h3 24 / body-l 20 / body 16 / small 14 / caption 12.
- **Logo:** preferir `noventor_isotipo_transparent.png` (no el `_dark.png` que requiere `mix-blend-mode: lighten`).

## Donde se rompen ambos sistemas
1. **Magic numbers tipográficos:** 28+ ocurrencias de `text-[Npx]` fuera de la escala oficial (ej. `text-[40px]`, `text-[80px]`, `text-[10px]`, `text-[15px]`).
2. **Tracking arbitrario:** 7 valores distintos para uppercase eyebrow (`0.18em` a `0.36em`).
3. **Opacidades textuales:** 18 niveles efectivos entre las dos webs (`/35` a `/85`) sin sistema semántico.
4. **Spacing:** `SectionWrapper` declara `sm md lg xl` pero el home Aulentra usa `!pt-0 !pb-4` overriding con `!important`.
5. **Easing:** 3 curves declaradas + curves inline mezcladas (`ease-out`, `ease-in-out`, `linear`).
6. **Iconografía:** SVG inline (15+), emojis (`/herramientas`), unicode (`AdminSidebar`). Tres sistemas coexistiendo.

## Tokens propuestos a sumar (ver auditoría 2026-04-27)
```ts
fontSize: {
  "numeral-xl": ["104px", { lineHeight: "0.82", letterSpacing: "-0.05em", fontWeight: "200" }],
  "numeral-lg": ["80px",  { lineHeight: "0.82", letterSpacing: "-0.05em", fontWeight: "200" }],
  "wordmark":   ["40px",  { lineHeight: "1",    letterSpacing: "0.18em",  fontWeight: "700" }],
  "wordmark-sm":["32px",  { lineHeight: "1",    letterSpacing: "0.18em",  fontWeight: "700" }],
  "micro":      ["12px",  { lineHeight: "1.4",  letterSpacing: "0.32em",  fontWeight: "500" }],
  "micro-xs":   ["10px",  { lineHeight: "1.4",  letterSpacing: "0.28em",  fontWeight: "500" }],
}
```

```css
/* globals.css — tokens semánticos de texto, reemplazan opacidades inline */
--text-strong:  rgba(236, 238, 248, 1);
--text-default: rgba(236, 238, 248, 0.85);
--text-muted:   rgba(236, 238, 248, 0.65);
--text-subtle:  rgba(236, 238, 248, 0.4);
```
