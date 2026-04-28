---
name: Brief de auditoría inicial — patrón que funcionó
description: La primera ronda de auditorías produjo 4 entregables coherentes; rescatar qué partes del brief explican ese resultado
type: feedback
---

El brief de auditoría inicial 2026-04-27 produjo 4 entregables que se integran limpiamente: hay solapamiento sano (cada agente reporta el mismo problema desde su lente sin contradecirse) y los 4 cierran con próximos pasos accionables.

**Why:** lo que funcionó fue (a) cada agente recibió su lente explícita ("desde Stripe/Linear/Apple/Vercel"), (b) se le dio permiso de redirigir hallazgos a otros roles en vez de invadirlos, (c) deuda declarada explícitamente cuando faltaba tooling (PDF), (d) ubicación + impacto + solución concreta como estructura obligada en QA. Sin esa estructura los outputs habrían sido ensayos.

**How to apply:**
- Para futuros despachos de auditoría/diagnóstico, pedir a cada agente: lente declarada, redirección a otros roles cuando aplique, deuda declarada cuando no pueda entregar el formato pedido, hallazgos con ubicación + impacto + solución.
- Aceptar deuda de formato (MD vs PDF) si el contenido está completo. La regla "mejor markdown excelente que PDF mediocre" rinde.
- El QA fue el más accionable de los 4 porque cada hallazgo tiene línea exacta de archivo. Replicar ese rigor en cualquier auditoría futura — los otros 3 agentes pueden ser más narrativos pero el de QA debe ser quirúrgico.
