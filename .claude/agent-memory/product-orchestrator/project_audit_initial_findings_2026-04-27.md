---
name: Auditoría inicial 2026-04-27 — hallazgos sistémicos
description: Resumen de los hallazgos cruzados que aparecen en ≥2 auditorías; útil para no repetir diagnóstico en próximas sesiones
type: project
---

Las 4 auditorías iniciales convergieron en un núcleo de problemas sistémicos. Los registro para que sesiones futuras no re-diagnostiquen lo ya diagnosticado.

**Hallazgos cruzados (alta confianza, ≥2 lentes):**

1. **Emojis y caracteres unicode como íconos.** Designer + QA: `/herramientas` Noventor (6 emojis) y `AdminSidebar` (caracteres `◧ ◨ $ ✉`). Solución unánime: SVG stroke 1.5 (Lucide/Phosphor) con tokens de color de marca.
2. **Hex colors hardcoded fuera de tokens.** Designer + Frontend + QA: 7+ archivos con `#A5B4FC`, `#67E8F9`, `#4F46E5`, `#FCA5A5`. Token `--danger` no existe. Migrar a CSS variables / tokens Tailwind.
3. **Forms públicos sin estados (loading/success/error).** QA + Designer: `HeroContactForm` Noventor, `/soporte`, `/contacto`. `/admin/login` y `/acceso` sí los tienen — sesgo de inversión hacia auth, no hacia lead.
4. **Código zombi del pivote 2026-04-23.** Frontend + QA + Narrative: `/portal` Noventor + `/mi-espacio` Aulentra + `HeroContactForm.tsx` + `CapasSection.tsx` + `MobileLoginPanel.tsx` siguen en disco sin importar. Memoria dice "descontinuado"; código no.
5. **Rutas huérfanas en Noventor.** Narrative + QA: `/enfoque`, `/impacto`, `/soluciones`, `/soporte` viven y responden 200, no están en nav. `/contacto` y `/soporte` ofrecen dos formularios para el mismo gesto.
6. **Wordmark Aulentra inconsistente.** Designer + QA: header sticky usa SVG inline, resto de la web usa PNG `aulentra_symbol_transparent.png`. Memoria `reference_aulentra_design_tokens` ya lo regulaba.
7. **Hrefs `#` en footers de ambas webs.** QA: ~5 enlaces dead por footer. Memoria `project_web_hyperlinks_pending` lo prohibía explícitamente.
8. **Magic numbers tipográficos / opacidades / tracking.** Designer + Frontend: 18+ valores `text-[Npx]` y 8+ niveles `text-fg/X` sin sistema. La escala oficial existe pero no se respeta.
9. **Repo dual sin núcleo compartido.** Frontend (lente única, alta confianza): 9-12 primitivas duplicadas casi carácter por carácter. Decisión arquitectónica madre.

**Decisiones que requieren Samuel (registradas en bloque dedicado del reporte de orchestrator 2026-04-27):**
- Borrar /portal y /mi-espacio del filesystem (sí/no).
- Monorepo pnpm vs vendoring para librería UI compartida.
- UserMenu Aulentra (650 líneas) — eliminar en favor de /acceso, o coexistir.
- Reducir Noventor a 4 rutas (eliminar /enfoque /impacto /soluciones /soporte) — confirmar.
- Atajos del Dashboard admin → navegación duplicada o acciones contextuales.
- Cierre del home Aulentra repite hero — copy nuevo o no.

**Why:** estos 9 hallazgos definen la base del trabajo de los próximos sprints. Cualquier nueva auditoría debería partir de aquí, no re-explorar.

**How to apply:** antes de proponer trabajo en cualquiera de los frentes anteriores, verificar si el plan de los Sprints 1-4 ya lo cubre y si las decisiones pendientes ya fueron resueltas por Samuel.
