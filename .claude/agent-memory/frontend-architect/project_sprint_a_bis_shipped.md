---
name: Sprint A-bis · Auth Aulentra ENTREGADO
description: 2026-04-27 cleanup post-Sprint-A; aulentra-login.ts queda como única fuente de sesión; 3 huérfanos eliminados
type: project
---

Sprint A-bis cerrado verde el 2026-04-27.

Hallazgo confirmado en verificación previa: tras Sprint A, `aulentra-auth.ts`, `aulentra-mock-data.ts` y `aulentra-mock-store.ts` quedaron 100% huérfanos (cero consumidores en `app/` o `components/`, solo se importaban entre sí). NO había unificación real porque no había dos sistemas vivos — solo `aulentra-login.ts` estaba activo.

**Acción ejecutada:**
- Eliminados (paths absolutos):
  - `Pagina Web - Aulentra/aulentra-web/src/lib/aulentra-auth.ts`
  - `Pagina Web - Aulentra/aulentra-web/src/lib/aulentra-mock-data.ts`
  - `Pagina Web - Aulentra/aulentra-web/src/lib/aulentra-mock-store.ts`
- `aulentra-login.ts` queda intacto (no renombrado): el archivo se ocupa específicamente del flujo de login + handoff entre fases, no es un session manager genérico (Aulentra delega la sesión real a la herramienta externa post-redirect).
- Cero cambios en `/acceso/page.tsx` y `/acceso/[slug]/page.tsx` — sus imports ya apuntaban a `aulentra-login.ts`.

**Estado final localStorage Aulentra:**
- `aulentra.login.pending` — handoff Fase 1 → Fase 2 (intencional, vive entre rutas distintas)
- `aulentra.login.session` — sesión activa para "retomar"
- `aulentra.solicitudes` — `/solicitar-acceso` (independiente, fuera de scope A-bis)

Cero keys huérfanas residuales.

**Validaciones:**
- `npm run build` Aulentra: ✓ Compiled successfully (única warning preexistente de `DocumentoCredencial` useEffect deps, no del scope).
- Dev `localhost:3001` Ready in 2.1s sin "missing module".
- 8/8 rutas devuelven 200: `/`, `/acceso`, `/acceso/[colegiosanjose|institutonorandino|academialaurel|lucia-mendez]`, `/solicitar-acceso`, `/enfoque`, `/producto`, `/recursos`, `/sobre`.
- Slugs inválidos hacen redirect cliente a `/acceso` correctamente.

**Reservados intactos:**
- UI `/acceso` (animaciones P3 credencial + P8 trama generativa, 5 fases).
- 4 perfiles seed en `aulentra-orgs.ts` (3 instituciones + 1 formador).
- Header/Footer/tokens.

**Pendiente (fuera de A-bis, ya catalogado):**
- Sprint B: microcopy, `<a>` interno → Link, centralización email `hola@aulentra.com`.
- Sprint C: hex hardcoded en SolicitudForm, Button primitive bypasseado.
