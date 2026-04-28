---
name: hrefs "#" en footers de ambas webs
description: Ambos footers acumulan dead links (Aviso legal, Privacidad, Términos, email) usando href "#" en vez de mailto/stub/disabled
type: feedback
---

Ambos footers (Aulentra Footer.tsx líneas 100,117-119; Noventor Footer.tsx líneas 90,95,112-114) tienen entre 3 y 5 hrefs "#" activos.

**Why:** Memoria project_web_hyperlinks_pending pide explícitamente NO hrefs externos hasta routing. Pero los emails contacto@noventor.com y hola@aulentra.com con href="#" son específicamente erosivos: deberían ser mailto: directos sin esperar routing. Stripe/Linear no entregan footers con dead links activos.

**How to apply:** En cada auditoría, grep "href=\"#\"" en components/layout/. Recomendar componente PendingLink con aria-disabled="true" y tooltip; mailto: directo para emails. Reportar como prioridad alto (es el footer, persistente en cada página).
