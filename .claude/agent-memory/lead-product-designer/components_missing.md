---
name: Componentes faltantes del sistema
description: Input, Field, Spinner, Icon no existen como componentes y se reimplementan inline. Resultado: ~200 líneas duplicadas y 3 sistemas paralelos de iconografía.
type: project
---

**Componentes UI que NO existen y deberían:**
- `<Input>` con props `label`, `error`, `helperText`, `optional`, `loading`. Reimplementado inline en `HeroContactForm` (Noventor), `/acceso` (Aulentra), `/admin/login` (Noventor).
- `<Field>` que envuelve `Label + Input + ErrorText + OptionalTag`.
- `<Spinner>` con tamaños `sm | md | lg` (14/16/20). Hoy hay 3+ implementaciones inline distintas.
- `<Icon>` con tree-shaking de Lucide o Phosphor. Hoy: 15+ SVGs inline + emojis (🏫 👨‍🏫 👥 📊 🔐 🌍 en `/herramientas`) + unicode (◧ ◨ $ ✉ ◈ ▤ ⚙ en `AdminSidebar`).

**Why:** El día que diseño Linear-grade exija un input nuevo, no debería haber decisión nueva — debería ser instanciar `<Input variant="..." />`. Hoy hay decisión nueva cada vez.

**How to apply:**
- Si Samuel pide construir un form nuevo, primero crear `<Input>` y `<Field>`. NO seguir con clases inline.
- Si Samuel pide un ícono nuevo, primero adoptar Lucide. NO sumar otro SVG inline al pool.
- Estos componentes son responsabilidad de Frontend implementar, pero el spec viene de Lead Product Designer (yo).

**Esfuerzo estimado:** 6 horas para el set completo. Reduce ~200 líneas duplicadas y elimina 3 sistemas de iconografía.
