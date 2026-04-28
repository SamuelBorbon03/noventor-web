---
name: Propuestas top-tier post-Sprint B 2026-04-27
description: Catálogo de gaps técnicos + 14 propuestas arquitectónicas + recuperable de carpetas, entregable autocontenido para alcanzar "perfecta antes de conectar herramienta externa"
type: project
---

Segunda entrega como Frontend Architect. 2026-04-27, post-Sprint B-2.

**Archivo:** `E:/NOVENTOR/AULENTRA/Pagina Web/Auditorias/frontend-architect_propuestas_2026-04-27.md`

**Why:** Samuel autorizó trabajar en paralelo a los 4 agentes para dejar ambas webs perfectas antes de conectar la herramienta externa de Aulentra. Lente arquitectura/sistema, sin solapar Designer ni Narrative.

**How to apply:**
- Antes de proponer cualquier sprint nuevo, consultar la sección 6 (hoja de ruta C-1 a C-5).
- Cualquier cambio en `/acceso`, `SolicitudForm`, gradiente Horizon, hex `#FCA5A5`, spinner inline → ya está catalogado en sección 4 (propuestas 4.1, 4.2, 4.3, 4.4, 4.5).
- Las 9 decisiones pendientes en sección 7 son hitos de bloqueo — no avanzar sin orden de Samuel en cada una.

**Hallazgos cuantitativos clave:**
- Gradiente literal `linear-gradient(90deg,#A5B4FC...)` en 7 archivos.
- Hex `#FCA5A5` en 3 archivos (6 ocurrencias, fuera de tokens).
- `animate-spin` SVG inline en 3 archivos (4+ instancias).
- `orgInitials` helper duplicado en 2 archivos.
- `/acceso/page.tsx` 682 líneas, `/acceso/[slug]/page.tsx` 455 líneas, `SolicitudForm.tsx` 300 líneas.
- Faltan: `error.tsx`, `loading.tsx`, `sitemap.ts`, `robots.ts`, `app/icon.tsx`, `app/opengraph-image.tsx`, `.env.example` en ambos repos.
- `cn.ts` idéntico carácter por carácter entre los dos repos.
- `lucide-react` en Noventor pero no en Aulentra → divergencia incipiente, `Provisional.tsx` reimplementa AlertCircle inline.

**Material recuperable identificado:**
- Plan Eyebrow + Divider primitives (en `05-frontend/02-componentes.md` Aulentra, planeado pero no creado).
- Schema.org JSON-LD (texto listo en `05-frontend/especificacion-tecnica.md` Noventor + `01-estructura-nextjs.md` Aulentra).
- Plan Husky + lint-staged + Lighthouse CI + `.env.example` (todo en `03-organizacion-proyecto.md` Aulentra, ausente en código).
- PR template con checklist (sección 9 de `03-organizacion-proyecto.md`).
- Regla "CSS nativo + IO, sin Framer/GSAP" (vale la pena formalizarla en CLAUDE.md o ARCHITECTURE.md).
- Convenciones `lib/utils/` y `lib/constants/` no aplicadas — recuperar al refactorizar para monorepo.

**Carpeta `aulentra-monorepo/` mencionada en brief: NO EXISTE.** Confirmado. La estructura real en `Pagina Web/` es: `Auditorias`, `PROPUESTAS`, `Pagina Web - Aulentra`, `Pagina Web - Noventor`, `Perfiles`, `analisis-estrategico-web.md/.pdf`.

**Estimación total:** 72 h ≈ 9 jornadas Architect dedicado. Comprimible a 40 h (C-1+C-2+C-3) si solo se prioriza el salto perceptual sin workspace.
