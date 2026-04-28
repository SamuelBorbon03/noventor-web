---
name: Button primitive bypasseado en submits críticos
description: Los flows de login y contact rendean buttons manuales en vez del primitive Button, divergiendo de visual del home
type: feedback
---

En Aulentra el primitive Button (px-7 py-3 + hover lift + shadow + active scale) no se usa en /acceso submit ni /acceso/[slug] submit. En Noventor el primitive (px-7 py-3.5) no se usa en ContactForm /soporte ni en login admin. Cada submit re-implementa estilos manuales.

**Reaparición Sprint A · 2026-04-27:** Form nuevo `SolicitudForm.tsx` (`/solicitar-acceso`) sigue el patrón roto. Importa `Button` y lo usa en success state, pero el submit principal del form construye `<button type="submit">` custom con `disabled:opacity-40`, gradient hex inline `linear-gradient(90deg,#A5B4FC...)`, spinner SVG inline. El primitive no soporta `loading` state ni `type="submit"+disabled+spinner` — por eso reincide cada vez que aparece un form crítico.

**Why:** Stripe / Linear / Apple: TODOS los CTAs del producto se sienten exactamente iguales al hover y al click. La inconsistencia mata la sensación premium en el momento más crítico (login = entrada al producto). Solicitud de acceso = primer touchpoint de conversión: si el botón se siente distinto al resto del producto, baja la confianza.

**How to apply:**
- En cada auditoría, grep `type="submit"` y verificar que cada submit pase por `<Button>`. Si hay variant inline (gradient brand del tenant), recomendar extender Button primitive con `variant="brand-gradient"` + `loading?: boolean` + `loadingLabel?: string` antes de aprobar la página.
- Solución estructural propuesta: extender Button con `loading` y `loadingLabel` y luego refactorizar de un solo golpe los 4 forms críticos identificados (login admin Noventor, ContactForm Noventor, SolicitudForm Aulentra, /acceso Aulentra).
- Mientras no se extienda, al menos pedir centralizar el gradient submit y los estilos disabled en una const exportada para evitar 4 copias divergentes que cruzan con `pattern_hex_hardcoded`.
