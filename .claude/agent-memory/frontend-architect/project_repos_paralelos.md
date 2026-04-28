---
name: Repos paralelos sin núcleo compartido
description: aulentra-web y noventor-web duplican primitivas, tokens y configuración; el costo solo se ve cuando hay cambios cross-cutting
type: project
---

Las dos webs viven en `Pagina Web/Pagina Web - Aulentra/aulentra-web/` y `Pagina Web/Pagina Web - Noventor/noventor-web/` como repos independientes (cada uno con su `package.json`, `tsconfig`, `tailwind.config.ts`, `globals.css`, su propio `src/components/ui/`).

**Why:** nacieron en sprints separados con marcas distintas; nadie ha tenido razón fuerte aún para unificar.

**How to apply:**
- 4 archivos son **idénticos** carácter por carácter o casi: `cn.ts`, `Container.tsx`, `PageTransition.tsx`, `Reveal.tsx`.
- 9 primitivas más son el mismo componente con tokens cambiados: `Badge`, `Button`, `SectionWrapper`, `PageHero`, `Footer`, `Header`, `Provisional`, `MobileNav`, `not-found.tsx`.
- Antes de proponer cualquier refactor que toque más de una primitiva, considerar si es momento de proponer un `packages/ui/` con pnpm workspaces. Recomendación: sí, antes de cablear backend.
- Lo que SÍ debe divergir y mantenerse separado: `Wordmark` (cada marca dibuja su isotipo distinto), `globals.css` (paletas), `tailwind.config.ts:colors` y los gradientes específicos.
- Lo que NO debe divergir aunque hoy lo haga: animaciones, easings, spacings, escala tipográfica (estructuralmente la misma con micro-diferencias innecesarias).
