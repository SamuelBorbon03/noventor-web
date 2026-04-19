# Noventor — Sitio web corporativo

Sitio web institucional de Noventor · empresa de investigación aplicada que transforma problemáticas reales en soluciones de alto impacto.

Next.js 14 · TypeScript · Tailwind CSS 3.4 · sistema de diseño **Obsidian premium** (paleta oro del brand kit exacto).

## Desarrollo

```bash
npm install
npm run dev        # http://localhost:3000
npm run build
npm run start
npm run lint
```

## Stack

| Tecnología   | Versión |
| ------------ | ------- |
| Next.js      | 14.2    |
| TypeScript   | 5.5     |
| Tailwind CSS | 3.4     |
| React        | 18.3    |

## Paleta Noventor (Obsidian premium)

| Token          | Hex       | Uso                               |
| -------------- | --------- | --------------------------------- |
| `obsidian`     | `#090A0C` | Fondo principal                   |
| `graphite`     | `#1B1E25` | Grafito · cuerpos secundarios     |
| `surface`      | `#14161C` | Superficies de card               |
| `ivory`        | `#E9E2D5` | Marfil · texto principal          |
| `gold`         | `#D8C29C` | Oro suave · UI, botón primario    |
| `gold-deep`    | `#B89D70` | Oro profundo · hover, énfasis     |
| `gold-bright`  | `#E5CE9F` | Oro brillante · destellos         |
| Gradiente oro  | `135deg, #E5CE9F → #D8C29C → #B89D70` | Wordmark, hairlines, CTAs |

## Tipografías

- **Inter** — tipografía principal (UI, cuerpo, H1-H3)
- **Playfair Display** — acentos editoriales puntuales (citas, cierres)

## Estructura

```
src/
 ├─ app/              · App Router · layout, page, globals.css
 ├─ components/
 │   ├─ layout/       · Header, Footer
 │   └─ ui/           · Badge, Button, Container, Reveal, SectionWrapper, Wordmark
 ├─ content/          · Copy centralizado (landing.ts)
 └─ lib/              · Utilidades (cn)
```

## Marcas de Noventor

Noventor opera como casa madre de varias marcas verticales. La primera es **Aulentra** · sistema operativo académico para instituciones educativas.
