---
name: Tres shells post-login coexisten — uno vivo, dos muertos
description: /admin Noventor vivo; /portal Noventor descontinuado; /mi-espacio Aulentra apagado con flag; código zombi pendiente de eliminar
type: project
---

A 2026-04-27 hay tres árboles post-login en disco:

1. **`/admin/*` (Noventor) — VIVO.** Wrapper `AdminShell`, sidebar con 3 secciones activas + 4 disabled, login 2 pasos. Patrón de referencia para cualquier shell futuro.
2. **`/portal/*` (Noventor) — DESCONTINUADO** según pivote 2026-04-23 ("sin portal de clientes"). El árbol completo y `PortalEmpresarial.tsx` (617 líneas) que abre el login a esa ruta siguen en disco.
3. **`/mi-espacio/*` (Aulentra) — APAGADO** con flag `MI_ESPACIO_ENABLED = false` en `layout.tsx`. Memoria explícita: "suspendido definitivamente".

**Why se mantiene vivo el código muerto:** falta orden explícita del usuario para borrar. Memoria del proyecto lo dice; código no lo refleja.

**How to apply:**
- Cuando se proponga cualquier refactor, considerar si toca rutas zombi.
- Antes de tocar `noventor-mock-data.ts` o `aulentra-mock-data.ts`, identificar qué partes alimentan las rutas muertas (academia/news/tickets en Aulentra; portalUsers/contract/ssoIntegrations en Noventor).
- Si el usuario pide "limpieza", el primer movimiento es borrar estos dos árboles. Beneficio: ~3000 líneas menos.
- `AdminShell` (3 KB, claro, auth-gated) es el patrón que cualquier nuevo shell post-login debe imitar.
