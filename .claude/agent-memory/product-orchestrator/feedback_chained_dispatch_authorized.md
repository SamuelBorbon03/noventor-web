---
name: Encadenamiento de sprints autorizado
description: Samuel autoriza pre-redactar briefs de fases siguientes para que Claude Code main despache sin esperar nueva intervención; pattern de "tren de sprints" con decisiones bloqueantes solo en puntos declarados
type: feedback
---

Samuel autoriza encadenamiento automático de sprints: el orchestrator pre-redacta los briefs de las N fases siguientes, y Claude Code main los despacha en orden sin esperar ping de Samuel entre sprint y sprint.

**Why:** velocidad de ejecución. Samuel no quiere ser bottleneck en handoffs mecánicos. Trabaja con `bypassPermissions` y modelo "action over explanation"; pedirle que active manualmente cada sprint duplica latencia sin agregar valor cuando las decisiones ya están cerradas.

**How to apply:**
- Cuando Samuel pida pre-redactar varios briefs en una respuesta, formato esperado: 1 brief por sprint, autocontenido, ejecutable sin contexto adicional.
- Los briefs deben respetar la cadena de dependencias declarada (pre-requisitos explícitos, "bloqueante de", "lidera").
- Decisiones de Samuel solo donde NO hay alternativa (creativas no resueltas en auditoría previa). Apuntar a cero, declarar las que aparezcan.
- Cada brief incluye criterios de STOP claros para que el agente receptor escale ante ambigüedad real, no asuma.
- Validaciones del orchestrator entre sub-tareas (ej. handoff Designer → Frontend en B-1 → B-2) sí son intervención del orchestrator, no de Samuel — esa coordinación es justamente nuestro rol.
- Activos cuidados (animaciones `/acceso` P3+P8, constelación hero Aulentra, P4 Buk Premium home, perfiles seed) se nombran explícitamente en cada brief como "no tocar" — patrón replicable.

Patrón validado en sesión 2026-04-27 con encadenamiento Sprint A → mini-QA → Sprint A-bis → Sprint B (B-1 + B-2).
