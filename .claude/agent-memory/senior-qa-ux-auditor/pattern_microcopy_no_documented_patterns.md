---
name: Microcopy de UX sin patrones documentados
description: Errores, espera y success messages divergen entre forms porque no hay documento de patrones; cada form reinventa
type: feedback
---

Hoy los mensajes de error siguen un patrón razonable (capitalización primera + punto final + bullet ●), pero **no está documentado**. Spera ("Verificando…", "Enviando…") sin progresión entre fases. Success ("Hemos recibido tu solicitud" vs "Mensaje recibido" vs "Confirmado") inconsistente entre forms.

**Why:** sin política escrita, cada form/error/CTA reinventa el patrón. Cuando Sprint X agrega un componente nuevo, copia el más cercano que encuentra y diverge ligeramente. La inconsistencia se acumula.

**How to apply:**
- En cada auditoría QA, comparar microcopy entre forms. Si divergen patrones (capitalización, punto final, imperativo vs gerundio, "por favor"), marcar como hallazgo MEDIO sistémico.
- Recomendar `docs/microcopy-patterns.md` con tabla: caso × tono × ejemplo. Mantenido por Narrative.
- Verificar errores: oración completa, primera mayúscula, punto final, imperativo (NUNCA "por favor").
- Verificar espera: gerundio + "…", variación si supera 600ms.
- Verificar success: confirmación afirmativa + qué pasa después + acción siguiente. NUNCA "✓ Enviado!" o "OK".
