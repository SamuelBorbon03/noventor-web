---
name: Capa mock como boundary intencional
description: localStorage es el target permanente hasta orden contraria; cada *-auth.ts y *-mock-store.ts está diseñado para reemplazo quirúrgico
type: project
---

La capa mock NO es deuda técnica. Es decisión arquitectónica deliberada. Confirmado por la directiva primordial sección 3.

**Why:** el usuario quiere iterar UI/UX/copy sin pagar el costo de un backend ni tomar decisiones de schema prematuramente. La mock simula contratos para que cuando llegue el backend, el reemplazo sea de implementación, no de arquitectura.

**How to apply:**
- NUNCA proponer Supabase, Auth.js, ORMs, fetches reales sin orden explícita del usuario.
- SÍ proponer mejoras a la mock que la hagan más reemplazable: validación zod en `loadSession`, schemas explícitos, particionado del seed por dominio.
- Cada función `saveX/loadX/clearX` debe quedar lista para conmutarse a `fetch` sin que ningún consumer cambie.
- Patrón ya implementado correctamente: `ADMIN_BACKEND_ENABLED = false` en `admin-auth.ts`, `EXTERNAL_TOOL_URL = process.env.NEXT_PUBLIC_AULENTRA_TOOL_URL ?? "..."` en `aulentra-login.ts`. Replicar este patrón cuando se añadan flags nuevos.
- Migración de schema en `loadSession` también está bien hecha (invalidar sesión vieja en vez de romper render).
