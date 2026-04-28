---
name: Forms públicos sin loading/success/error states
description: Inversión de UX states ocurre solo en forms autenticados; los públicos quedan con onSubmit preventDefault sin feedback
type: feedback
---

ContactForm /soporte (Noventor) y /contacto (Noventor) tienen onSubmit que solo previene reload. Sin loading, sin success, sin error. El usuario clickea y nada pasa visiblemente.

En contraste, /acceso Aulentra y /admin/login Noventor SÍ tienen estados completos (busy, error, success path).

**Why:** Patrón implícito: solo se invierte tiempo de UX en flows con usuarios autenticados, no donde el usuario es lead/visitor. Pero los leads son la conversión más importante de las webs públicas.

**How to apply:** En cada auditoría, identificar todos los <form> en /app/ y verificar que cada uno tenga al menos los 4 estados (idle, submitting, success, error). Si no hay backend, recomendar mock con setTimeout 800-1200ms + persist localStorage. Si onSubmit es solo preventDefault, marcar como hallazgo prioridad alto.
