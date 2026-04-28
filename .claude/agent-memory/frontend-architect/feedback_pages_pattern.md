---
name: Patrón páginas SSR + content/ as const
description: Páginas estáticas como server components que reciben datos de content/X.ts; patrón intencional, no romperlo
type: feedback
---

Las páginas estáticas (`/sobre`, `/producto`, `/enfoque`, `/recursos` Aulentra; `/nosotros`, `/herramientas`, `/enfoque`, `/impacto`, `/soluciones` Noventor) siguen un patrón sólido:

```tsx
import { content } from "@/content/X";
export const metadata = { title: ..., description: content.intro.join(" ") };
export default function Page() {
  return (<><PageHero ... /><SectionWrapper><Reveal><Badge>...</Badge>...</Reveal></SectionWrapper>...</>);
}
```

**Why:** el copy itera con el socio del usuario; debe ser fácil cambiar texto sin tocar JSX. `as const` da inferencia exacta y previene mutaciones.

**How to apply:**
- Mantener la separación: páginas son server components puros (no `"use client"` salvo `Reveal` interno).
- El copy va siempre en `src/content/X.ts` con `as const`.
- Para el copy provisional propio, usar el componente `<Provisional />` (memoria `feedback_content_provisional`).
- Si una página necesita interacción puntual, crear un componente cliente local (`<MyClientWidget />`) en vez de marcar la página entera como cliente.
- Patrones de duplicación visual entre páginas (ej: `font-serif italic ... border-l-2 border-primary pl-5`) son candidatos a primitivas (`EditorialQuote`, `EditorialBlock`) — pero solo extraer cuando aparezca el tercer uso (rule of three).
