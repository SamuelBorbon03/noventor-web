---
name: Sprint B-2 · Implementación specs Designer ENTREGADO
description: 2026-04-27 — 8 tareas ejecutadas. Mockups Aulentra eliminados, hero+cierre Editorial Narrative, watermark Provisional, wordmark óptico, Lucide icons, /acceso guard, PNG transparent Noventor, email centralizado.
type: project
---

Sprint B-2 entregado 2026-04-27. Builds verdes en ambas webs.

## Decisiones de scope (Samuel)
- Cierre home Aulentra → **Opción B (Editorial Narrative)**. Hero ahora dice "No cambia lo que haces. Cambia cómo funciona." y AccessFinal cierra con arco temporal "Hoy gestionas / Mañana puede operarse sola" + "Aulentra construye ese mañana."
- Wordmark Aulentra → **mantener SVG** + mejoras ópticas (no migración a PNG).
- Guard `/acceso` → **Footer + Header ambos** ocultos. `/solicitar-acceso` mantiene chrome.
- **Eliminar mockups Aulentra en Noventor** (4 componentes + 1 ruta) → contradicen arquitectura "vitrina + producto en herramienta externa".

## Archivos modificados
**Aulentra (`aulentra-web/src/`):**
- `components/home/AulentraHero.tsx` — copy gradient
- `components/home/AccessFinal.tsx` — headline a 2 voces + afirmación final reescritos
- `components/ui/Provisional.tsx` — refactor a 4 variantes con `watermark` default
- `components/ui/Wordmark.tsx` — `translate-y-[1px]` baseline + transition `font-size`
- `components/ui/PendingLink.tsx` — **nuevo** primitive para links sin destino aún
- `components/layout/Header.tsx` — `usePathname` guard /acceso + size `sm` cuando scrolled
- `components/layout/Footer.tsx` — guard /acceso + `CONTACT_EMAIL` import + `<PendingLink>` legales
- `app/acceso/page.tsx` — `mailtoUrl` helper centralizado
- `app/recursos/page.tsx` — wrapper `relative` para watermark
- `app/solicitar-acceso/SolicitudForm.tsx` — `<a>` interno → `<Link>`, email centralizado
- `lib/contact.ts` — **nuevo** `CONTACT_EMAIL` + `mailtoUrl()` helper

**Noventor (`noventor-web/src/`):**
- `app/herramientas/page.tsx` — eliminados 2 enlaces a mockups + import `Link` removido
- `components/admin/AdminSidebar.tsx` — íconos Lucide (LayoutDashboard, Wrench, DollarSign, Inbox, Handshake, FileText, Settings)
- `components/ui/Wordmark.tsx` — PNG transparent + `translate-y-[1px]`, sin `mixBlendMode`
- `next.config.mjs` — redirect 308 `/herramientas/aulentra` → `/herramientas`
- `package.json` — `lucide-react@^1.11.0` añadido

## Archivos eliminados (Noventor)
- `components/herramientas/AulentraMockupFormador.tsx`
- `components/herramientas/AulentraMockupEstudiante.tsx`
- `components/herramientas/AulentraMockupDocente.tsx`
- `components/herramientas/AulentraMockupAdmin.tsx`
- `components/herramientas/` (carpeta vacía)
- `app/herramientas/aulentra/page.tsx`
- `app/herramientas/aulentra/` (carpeta vacía)

## Patrones nuevos disponibles
- **`<Provisional variant="watermark">`** — default. Esquina superior derecha, requiere `relative` en padre. 4 variantes: watermark / eyebrow-suffix / inline / block (legacy).
- **`<PendingLink>`** — placeholder con `aria-disabled` para links sin destino. Migrar a `<Link href>` cuando exista la página real.
- **`CONTACT_EMAIL` + `mailtoUrl()`** en `lib/contact.ts` — fuente única para `hola@aulentra.com`. Pasar por `mailtoUrl({ subject, body })` cuando hay plantilla.

## Follow-ups (no bloqueantes)
- `/sobre.ts` Aulentra: revisar headline duplicado con el nuevo hero ("No cambia lo que haces..."). Sprint posterior, no bloqueante.
- Microcopy SolicitudForm: el QA flagged microcopy débil pero mejora exigía reescritura → **escalado a Narrative**.
- Tokens base + primitivas Input/Field/Spinner/Icon: Sprint C.
- Hex hardcoded en SolicitudForm (`#FCA5A5`): Sprint C.
- Button primitive bypasseado en SolicitudForm + AccessFinal: Sprint C.

## Notas técnicas
- `lucide-react` instalado fija version `1.11.0` en este registro local. API confirmada: 7 íconos disponibles + tipo `LucideIcon` exportado.
- Next 14 `permanent: true` emite **308** (no 301). Comportamiento canónico, idéntico a redirects Sprint A.
- Builds productivos verdes en ambas webs. Dev server Aulentra puede mostrar 500 stale-cache hasta restart manual — la verdad canónica es `npm run build`.
