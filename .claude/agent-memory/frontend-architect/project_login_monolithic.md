---
name: Login monolíticos UserMenu y PortalEmpresarial
description: Componentes de auth desktop con 600+ líneas que concentran estado, formularios, persistencia y branding; bloquean cualquier rediseño limpio
type: project
---

`aulentra-web/src/components/layout/UserMenu.tsx` (650 líneas) y `noventor-web/src/components/layout/PortalEmpresarial.tsx` (617 líneas) son los dos archivos más pesados del proyecto.

Cada uno mezcla en un solo `"use client"`:
- Estado local (open, auth state machine, email, password, recovery fields, refs).
- Hidratación de sesión persistida.
- Dos formularios completos (login + recovery con 2 pasos).
- Click-outside, Escape, focus trap.
- Persistencia + router.push post-login.
- Renderizado de 6+ estados visuales con branding distinto en cada uno.

Hermano mobile: `noventor-web/src/components/layout/MobileLoginPanel.tsx` (437 líneas).

**Why se llegó aquí:** ambos crecieron incrementalmente con cada feature de auth (recovery, código 6 dígitos, captcha, retomar sesión). Ningún sprint dedicado a refactor.

**How to apply:**
- Si el usuario pide "tocar el header", abrir estos archivos primero — son 90% del riesgo del cambio.
- Antes de cualquier rediseño del flujo Aulentra, consultar si `UserMenu` se elimina (recomendación) o coexiste con `/acceso`.
- En Noventor, `PortalEmpresarial` apunta a `/portal` (descontinuado). Si Sprint A elimina `/portal`, este componente queda huérfano y se elimina con él.
- Patrón correcto post-refactor: `LoginPopover` (UI) + `useAuthState` (hook con state machine) + `loginActions` (funciones puras). Cada uno < 150 líneas.
