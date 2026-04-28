---
name: Cache .next corrupto tras cleanup masivo de rutas
description: Cuando se borran múltiples rutas y componentes con dev server activo, el webpack runtime queda apuntando a un grafo de módulos inexistente y devuelve 500 progresivos
type: feedback
---

Tras Sprint A · 2026-04-27 (cleanup que borró `/mi-espacio/*`, `components/espacio/*`, `UserMenu`, `HeroContactForm`, `CapasSection`, etc.), el dev server Aulentra :3001 mantuvo el cache `.next/` antiguo. Resultado: rutas que no participaron del cleanup (`/producto`, `/recursos`, `/sobre`, `/enfoque`) empezaron a devolver HTTP 500 con error `Cannot find module './842.js'` desde `webpack-runtime.js`. El chunk EXISTÍA físicamente en `.next/server/chunks/842.js` — el problema es el manifest del runtime apuntando a un grafo de módulos pre-cleanup. Degradación progresiva: con el tiempo cayó también `/`. Solo `/acceso` y `/solicitar-acceso` (ruta nueva del sprint) seguían respondiendo 200.

**Why:** Next.js dev server hot-reloads cambios pequeños bien, pero un cleanup masivo (>30 archivos eliminados) deja el grafo de webpack en estado inconsistente sin un reinicio limpio. El SSR intenta cargar artefactos viejos que apuntan a imports que ya no existen.

**How to apply:**
- En auditorías post-cleanup masivo, **incluir como primer paso** verificar HTTP de cada ruta. Si encuentras 500s, NO asumas que el código está roto — inspecciona el error stack: si dice `Cannot find module './XXX.js'` y el chunk está en disco, es cache corrupto, no bug de código.
- En el reporte, deja claro que el código fuente está íntegro y la solución es operacional: detener `next dev`, `rm -rf .next`, reiniciar.
- Veredicto debe ser ÁMBAR (no rojo) si esto es lo único que bloquea — no es bug introducido, es efecto del cleanup sin reinicio limpio.
- En sprints futuros que involucren cleanup masivo, recordar al frontend-architect que el reporte debe incluir el reinicio limpio del dev server como último paso del checklist.
