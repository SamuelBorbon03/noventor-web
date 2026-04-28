---
name: Wordmark Aulentra usa SVG inventado en header, PNG canónico en todo lo demás
description: La presencia de marca más persistente (header sticky) renderiza un SVG distinto al PNG aprobado en home/login/footer
type: feedback
---

src/components/ui/Wordmark.tsx tiene una función AulentraSymbol() que renderiza un SVG inline (curva con núcleo y horizonte) usado en Header.tsx. El home, /acceso, footer y otras secciones SÍ usan /brand/aulentra_symbol_transparent.png.

**Why:** Memoria reference_aulentra_design_tokens dice explícitamente: "logo siempre el PNG transparent (no el RGB)". El header (la presencia de marca más vista) viola esta regla.

**How to apply:** En toda auditoría Aulentra, verificar que <Image src="/brand/aulentra_symbol_transparent.png"> sea el único patrón de isotipo. Si Wordmark.tsx tiene un AulentraSymbol inline, reportar como hallazgo prioridad alto. Aplicar misma regla a Noventor con noventor_isotipo_transparent.png.
