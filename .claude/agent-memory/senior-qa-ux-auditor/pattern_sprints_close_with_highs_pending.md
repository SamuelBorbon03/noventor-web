---
name: Sprints cierran "verde" con hallazgos altos pendientes
description: Los sprints cierran como exitosos sin agotar los hallazgos altos de la auditoría QA previa, dejando los mismos bugs vivos sprint tras sprint
type: feedback
---

Sprint A (cleanup), A-bis (auth Aulentra), B-2 (8 tareas) cerraron "verde". Ninguno agotó los hallazgos altos preexistentes documentados en mi auditoría QA inicial 2026-04-27.

**Lo que NO se cerró tras 3 sprints:**
- G-15: Footer Noventor sigue con 5 dead links (`href="#"` en email, LinkedIn, legales). Aulentra sí migró a PendingLink + mailto.
- G-16: Wordmark Aulentra sigue usando `AulentraSymbol` SVG inline en vez del PNG transparent. Sprint B-2 incluso optimizó el SVG (`translate-y-[1px]`) en vez de eliminarlo.
- G-17: Emojis nativos (🏫 👨‍🏫 👥 📊 🔐 🌍) siguen en `/herramientas/page.tsx` líneas 158-163.
- G-18: Errores en `/admin/login` siguen en `text-gold/80` (mismo color que badges positivos).
- G-19/G-20: Form `/contacto` Noventor sin onSubmit, sin id/name, sin htmlFor — completamente roto.

**Why:** se prioriza lo nuevo y visible (features de sprint) sobre lo persistente y crítico (bugs heredados). Sin checklist de salida obligatorio, "verde = compiló". Patrón se cementa cada sprint.

**How to apply:**
- En cada auditoría QA, abrir reportando explícitamente cuáles hallazgos previos NO se cerraron en el último sprint.
- Recomendar checklist de cierre de sprint con item bloqueante: "hallazgos prioridad ALTA del último sprint QA: cerrados o explícitamente diferidos con razón documentada".
- Esto es la propuesta 3 más impactante del sistema. Sin ella, el patrón se repite indefinidamente.
