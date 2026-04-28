---
name: Patrones premium aprobados
description: Decisiones visuales ya aprobadas por Samuel que están al nivel del estándar mundial. NO proponer cambios contra estos.
type: project
---

## Patrones cerrados que defienden el estándar Stripe/Linear/Apple/Vercel

### Aulentra
1. **Hero P4 Buk Premium con matriz 4×4 de capítulos + constelación atmosférica.** Implementado en `AulentraHero.tsx`. La matriz reemplaza la barra plana de features. NO eliminar.
2. **`/acceso` login en 5 fases (form → credential → recognizing → resume → unknown_org).** Implementado en `acceso/page.tsx` + `TramaGenerativa` + `DocumentoCredencial`. La trama generativa reactiva (estados idle/typing/valid/error) está calibrada. P4 split editorial está reservada (no eliminar el componente).
3. **Cross-fade Aulentra → institución** en `RecognizingView` con stage 0/1/2 timing 80ms/380ms. Es probablemente el detalle de marca más fuerte del producto.
4. **PageHero institucional** (eyebrow + headline + subtitle + regla horizon + back-link) repetido en `/producto`, `/enfoque`, `/sobre`, `/recursos`, `/solicitar-acceso`. NO romper la familia visual de páginas interiores.
5. **Sigilos laterales en pantallas tenant** post-login. Confirmado en sesión 2026-04-26.
6. **Wordmark + isotipo SVG vectorial** (no PNG) — gradient horizon-soft con linear-gradient indigo→cyan.

### Noventor
1. **`AdminShell` con sidebar 260px + header + max-width 1100px** en dashboard. Estructura SaaS clásica, está bien.
2. **`KpiCard + RevenueLineChart + SubscriptionsBarChart`** del admin v1 entregado. Wireframe aprobado.
3. **Wordmark con isotipo PNG `noventor_isotipo_dark.png` + `mix-blend-mode: lighten`.** RESERVA: este patrón funciona en dark, pero rompe en fondos claros. La auditoría 2026-04-27 propone migrar a `noventor_isotipo_transparent.png` (que ya se usa en sidebar admin). Confirmar con Samuel antes de cambiar global.
4. **Footer con 3 columnas (Sitio · Herramientas · Contacto) + propósito superior + legal inferior.** Patrón aprobado.

## Patrones a vigilar pero no tocar sin aprobación
- **Constelación 100vw del hero Aulentra** — sangrado intencional contra el Container. Si se cambia el tone, hay que mover la constelación al body como capa fixed.
- **Documento institucional SVG** en `IdentityDeclaration` — artefacto editorial, no afirma feature. NO sustituir por mockup de UI.
- **`Provisional` badge** — funcional pero rompe composición. Pendiente de revisión visual (auditoría 2026-04-27 propone watermark en lugar de pill).
