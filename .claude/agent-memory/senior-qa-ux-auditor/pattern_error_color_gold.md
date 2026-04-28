---
name: Estados de error en color text-gold/80 (Noventor)
description: Login /admin y otros flujos Noventor pintan errores en oro, igualándolos visualmente a eyebrows positivos y matando la affordance de error
type: feedback
---

src/app/admin/login/page.tsx líneas 222-230 y 301-306: los mensajes de error "Ingresa un correo con formato válido", "Este correo no tiene acceso al panel", "Contraseña incorrecta" se pintan en text-gold/80 — exactamente el mismo color que badges y eyebrows positivos del brand.

**Why:** Affordance crítica rota. Los estados de error existen para llamar la atención visual, no para mimetizarse con el resto de la UI. El brand kit Noventor (gold/obsidian/ivory) no contempla un error color, pero por eso mismo necesita uno explícito.

**How to apply:** En toda auditoría Noventor, grep "text-gold" en archivos con "error" o "invalid" en el nombre. Si los errores usan oro, reportar como hallazgo prioridad alto. Recomendar definir token --error: #FCA5A5 (mismo rosado de Aulentra) o un derivative del brand. Aulentra ya lo hace bien con #FCA5A5; Noventor debería seguir el mismo patrón.
