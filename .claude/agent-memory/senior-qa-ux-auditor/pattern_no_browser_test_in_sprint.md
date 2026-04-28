---
name: Browser test mobile no se ejecuta en ningún sprint
description: Memoria del proyecto exige test mobile 375-440px antes de aprobar UI; ningún sprint ni auditoría lo ha cumplido
type: feedback
---

Memoria global `feedback_qa_before_ui_delivery` exige: "probar en browser (desktop + mobile) antes de decir 'listo'; compilar ≠ funcionar; mobile a 375px-440px siempre".

**Realidad observada en 4 sprints + 4 auditorías paralelas:**
Ningún screenshot mobile, ningún test browser real. Designer (§1.2.9) y QA inicial levantaron sospecha sobre capítulos hero a 375px, pero nadie verificó. Las 4 auditorías paralelas declararon explícitamente esta limitación en cierre.

**Why:** los agentes no tienen acceso browser. El usuario (Samuel) no se ha comprometido a ejecutar el QA browser session post-sprint. Resultado: los fixes implementados son "lo que el código sugiere que pasará", no "lo que pasa".

**How to apply:**
- Cada auditoría debe declarar la limitación al inicio.
- Recomendar QA browser session de 30 min como obligación post-sprint (mi propuesta 7).
- Marcar hallazgos sospechados (no verificados) con etiqueta explícita "REQUIERE VERIFICACIÓN BROWSER".
- Hasta que el proceso de QA humano se establezca, asumir que cada sprint puede tener bugs visuales/funcionales no detectados.
