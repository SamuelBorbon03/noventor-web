---
name: Sprint A · Cleanup estructural ENTREGADO
description: 2026-04-27 — eliminadas las superficies muertas (portal Noventor, mi-espacio Aulentra, rutas legacy, UserMenu) + redirects 301 + form solicitar-acceso mock + atajos admin a Link
type: project
---

Sprint A cerrado el 2026-04-27. Ambas webs en estado limpio antes del rediseño Sprint B.

**Why:** la auditoría inicial 2026-04-27 detectó 3 shells post-login (portal, mi-espacio, admin) cuando solo /admin sigue vivo, y el desorden bloqueaba cualquier sprint posterior de marca/copy.

**How to apply:** al ver referencias a `/portal`, `/enfoque`, `/impacto`, `/soluciones`, `/soporte` en Noventor — son rutas eliminadas y los redirects 301 las absorben en `next.config.mjs`. Mismo patrón con `/mi-espacio` en Aulentra. NO las recrear sin orden explícita de Samuel.

**Lo que se borró (Noventor):**
- `src/app/{portal,enfoque,impacto,soluciones,soporte}/`
- `src/components/portal/`, `layout/PortalEmpresarial.tsx`, `layout/MobileLoginPanel.tsx`
- `src/lib/noventor-{auth,mock-data,mock-store}.ts`
- `src/content/{enfoque,impacto,soluciones,soporte}.ts`
- 2 huérfanos en `src/app/`: `HeroContactForm.tsx`, `CycleSection.tsx`

**Lo que se borró (Aulentra):**
- `src/app/mi-espacio/` completo
- `src/components/espacio/` completo
- `src/components/layout/UserMenu.tsx`
- 2 huérfanos en `src/app/`: `HeroContactForm.tsx`, `CapasSection.tsx`

**Lo que NO se borró pero quedó huérfano:**
- `src/lib/aulentra-auth.ts` y `aulentra-mock-data.ts` y `aulentra-mock-store.ts` quedan sin consumidores activos. El brief prohibió borrarlos. Sprint A-bis los unificará con `aulentra-login.ts` o los eliminará. JSDoc actualizado avisa del estado huérfano.

**Lo que se redistribuyó:**
- Ciclo de 6 fases · /enfoque → `/nosotros` (sección "Cómo trabajamos" entre identidad y valores). Componente `CycleSection` movido a `src/components/sections/CycleSection.tsx` y reutilizado. Copy literal preservado, campo `brief` derivado de la primera oración del `body`.
- Modelo Noventor → Marca · /soluciones → `/herramientas` (sección entre HERO y AULENTRA). Nuevo `src/content/herramientas.ts` siguiendo el patrón content/.

**Cambios en archivos vivos:**
- Header Noventor: comentario obsoleto `/portal` → `/admin`.
- Header Aulentra: removido early-return de `/mi-espacio` + import muerto `usePathname`.
- Footer Noventor: comentario obsoleto `Portal Empresarial` → `panel /admin`.
- Footer Aulentra: removido early-return de `/mi-espacio` + import muerto `usePathname`.
- Dashboard `/admin` Noventor: 2 atajos `<a>` → `<Link>` next/link (decisión #7).
- `not-found.tsx` Noventor: `/soporte` → `/contacto` + copy del párrafo ajustado.
- `/solicitar-acceso` Aulentra: stub → form mock real con persistencia en `localStorage` key `aulentra.solicitudes`. Refactor a server `page.tsx` + cliente `SolicitudForm.tsx` para preservar `metadata`.

**Validación:**
- `npm run build` pasa limpio en ambos repos (warnings preexistentes en `/admin/finanzas` y `DocumentoCredencial.tsx`, fuera de scope).
- Redirects 301/308 funcionando en dev: 6 en Noventor, 2 en Aulentra.
- 0 hrefs a rutas muertas en código vivo. Solo comentarios JSDoc de migración (intencionales).
