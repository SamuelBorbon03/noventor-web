---
name: Pivotes documentados sin cleanup post-decisión
description: Cada pivote registrado en memoria deja archivos huérfanos, comentarios obsoletos y rutas duplicadas que erosionan la confianza en el repo
type: feedback
---

Aulentra: HeroContactForm.tsx (~580 líneas) y CapasSection.tsx (~120 líneas) sin uso. ImpactMetrics.tsx en components/home/ sin uso (memoria lo declara como referencia "queda en disco"). Noventor: rutas /portal/* descontinuadas siguen en disco; /contacto coexiste con /soporte; comentarios "Portal Empresarial" en Header/Footer apuntan a un pasado que no existe.

**Why:** Memoria documenta 4 pivotes en 30 días (web 2026-04-23, auth Aulentra, Mi Espacio suspendido, panel /admin). Cada uno deja vestigios. Mantener archivos sin importar erosiona confianza: el siguiente desarrollador asume que están vivos y los extiende.

**How to apply:** En cada auditoría, ejecutar grep para imports que apunten a archivos sospechosos (HeroContactForm, CapasSection, ImpactMetrics, /portal). Si import count = 0, reportar como hallazgo medio. Recomendar al usuario abrir un task de cleanup en la siguiente sesión cada vez que se documente un pivote.
