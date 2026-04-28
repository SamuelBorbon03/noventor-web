---
name: Tres sesiones Aulentra coexisten silenciosamente
description: aulentra-auth.ts y aulentra-login.ts no se conocen; tres claves localStorage distintas; un usuario logueado en uno NO aparece logueado en el otro
type: project
---

Aulentra tiene tres entidades de sesión paralelas:

1. **`AulentraSession`** definida en `aulentra-auth.ts`, key `aulentra.session`, usada por `UserMenu` (header) y `mi-espacio/layout.tsx`. Origen: flujo viejo del login en header.
2. **`LoginSession`** definida en `aulentra-login.ts`, key `aulentra.login.session`, usada por `/acceso` (flujo SaaS v2). Origen: flujo nuevo de 2 pasos con detección de tenant.
3. **`PendingLogin`** también en `aulentra-login.ts`, key `aulentra.login.pending`, paso intermedio entre `/acceso` y `/acceso/[slug]`.

**Why coexisten:** `aulentra-login.ts` se introdujo para el flujo SaaS sin rediseñar el `aulentra-auth.ts` viejo. `UserMenu` siguió usando el sistema viejo, `/acceso` adoptó el nuevo. Nadie unificó.

**How to apply:**
- Un usuario que se autentica por `/acceso` NO aparece autenticado en el header (que lee la otra key). Inverso también.
- Hoy es invisible porque `mi-espacio` está apagado. Si vuelve a encenderse sin unificar, todo se rompe.
- Antes de cualquier refactor del auth Aulentra, decidir: eliminar `UserMenu` (mi recomendación, ya que `/acceso` cubre todo) o unificar las tres entidades en una sola noción de sesión.
- También hay dos lookups distintos: `mockLookup` en auth (heurística "edu en dominio") y `lookupOrgByEmail` en orgs (whitelist contra `AULENTRA_ORGS`/`AULENTRA_FORMADORES`). El segundo es la fuente de verdad real.
