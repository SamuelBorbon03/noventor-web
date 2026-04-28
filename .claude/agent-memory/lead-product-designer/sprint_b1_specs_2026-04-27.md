---
name: Sprint B-1 specs entregadas 2026-04-27
description: Specs visuales del sprint de fixes top-3 visible inmediato + decisiones #6 y #9 de la auditoría inicial. B-2 Frontend implementa después.
type: project
---

Specs entregadas para `frontend-architect` el 2026-04-27. Cubre 7 sub-tareas:

1. **B-1.1 Cierre home Aulentra** — 3 propuestas (Imperativa, Editorial Narrative, Categórica). Recomendación fuerte: Opción B (eleva *"Aulentra no cambia lo que haces. Cambia cómo funciona."* al hero y reescribe cierre con afirmación nueva).
2. **B-1.2 Provisional watermark** — propuesta `<Provisional variant="watermark">` esquina superior derecha 10px tracking 0.32em uppercase, sin caja; mantener variantes `inline` y `block` legacy.
3. **B-1.3 Wordmark Aulentra** — RECHAZADO migrar a PNG. El Wordmark SVG vectorial es patrón cerrado en `patterns_approved.md`. Propuesta alternativa: ajustar tamaños del SVG existente sin tocar tecnología.
4. **B-1.4 Iconografía /herramientas** — mapeo emoji → Lucide para 4 emojis en `AulentraMockupFormador.tsx` (`👥💳📅`) y `AulentraMockupEstudiante.tsx` (`⚡`). Hallazgo: el brief decía `AulentraMockupAdmin.tsx` pero ahí no hay emojis.
5. **B-1.5 AdminSidebar** — mapeo unicode → Lucide para los 7 ítems. `LayoutDashboard / Wrench / DollarSign / Mail / Handshake / FileText / Settings`.
6. **B-1.6 Guard Footer /acceso** — `if (pathname.startsWith('/acceso')) return null;` en Footer + Header Aulentra. `/solicitar-acceso` SÍ mantiene chrome (no es inmersivo).
7. **B-1.7 Logo Noventor → transparent** — mover `Wordmark.tsx` a `noventor_isotipo_transparent.png` y eliminar `mixBlendMode: lighten`. Asset existe.

**Why:** alinear B-2 sin ambigüedad; las specs traducen los hallazgos a valores numéricos exactos.

**How to apply:**
- Si Samuel cuestiona B-1.3, sostener: el SVG Wordmark es patrón cerrado y migrar al PNG rompe el gradient horizon-soft que es el sello visual del header.
- Para B-1.4, el brief original tenía un error de localización: confirmar con Frontend que tocará Formador + Estudiante, no Admin.
- Para B-1.1, esperar elección de Samuel antes de despachar B-2.
