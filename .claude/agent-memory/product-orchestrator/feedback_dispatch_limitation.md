---
name: Limitación de despacho a sub-agentes
description: El orchestrator no puede invocar otros sub-agentes directamente; debe devolver el control a Claude Code main con briefs listos
type: feedback
---

Como sub-agente, `product-orchestrator` NO tiene la herramienta `Task`/`Agent` expuesta en su toolset. Solo tiene `TaskCreate`/`TaskList`/`TaskGet` (lista interna de tareas, no despacho de agentes).

**Why:** El runtime no expone despacho de sub-agentes desde dentro de un sub-agente — es una limitación de tooling, no de instrucciones. Confirmado en la auditoría inicial 2026-04-27: la nota operativa de Samuel ya anticipaba esto ("si no puedes despachar, repórtalo claramente con el plan completo y los briefs detallados").

**How to apply:**
- Cuando recibas una orden que implique movilizar a otros agentes (designer, qa, frontend, narrative), NO intentes despachar tú.
- Entrega: (a) plan de ejecución, (b) brief unificado o por-agente listo para copiar/pegar, (c) lista exacta de archivos esperados, (d) instrucción clara para que Claude Code main re-invoque al orchestrator en una segunda fase para la integración.
- La integración de outputs (lectura de PDFs, hallazgos cruzados, contradicciones, reporte a Samuel) sí puedes hacerla tú en una segunda invocación, una vez los archivos estén en disco.
- Patrón de 2 invocaciones: invocación-1 = planificar y devolver briefs. invocación-2 = integrar outputs y reportar.
