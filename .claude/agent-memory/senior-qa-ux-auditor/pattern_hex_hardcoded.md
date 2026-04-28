---
name: Hex hardcoded fuera de tokens
description: Colores brand aparecen inline en SVGs y gradients en múltiples archivos, los tokens definidos en tailwind.config.ts no se respetan
type: feedback
---

Los colores #A5B4FC, #67E8F9, #4F46E5, #3B82F6, #06B6D4, #FCA5A5, #8B5CF6 (Aulentra) y los hex inline en /admin (Noventor) aparecen hardcoded en al menos 7 archivos cuando hay tokens definidos en tailwind.config.ts.

**Why:** Cualquier cambio de marca obliga a tocar 7 archivos manualmente. Token system se vuelve irrelevante.

**How to apply:** En toda auditoría, ejecutar grep "#[0-9A-Fa-f]{6}" sobre src/ para inventariar y reportar como hallazgo de prioridad media o como patrón recurrente. Recomendar trasladar a CSS variables en globals.css o utilities Tailwind, NO a style inline.
