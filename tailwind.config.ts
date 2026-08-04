import type { Config } from "tailwindcss";

// Tokens oficiales del brand kit Noventor —
// fuente: /noventor_brand_kit/docs/noventor_brand_tokens.json
// Paleta Obsidian premium: fondo obsidiana, acento oro, texto marfil.
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.5rem", // 24px mobile
        md: "3rem",        // 48px tablet
      },
      screens: {
        "2xl": "1120px",
      },
    },
    extend: {
      colors: {
        // Obsidiana estética anterior (preferida sobre pantalla) +
        // oros exactos del brand kit aprobado.
        obsidian:  "#090A0C",  // Fondo principal — profundidad con ligero calor
        ivory:     "#E9E2D5",  // Marfil exacto
        graphite:  "#1B1E25",  // Grafito exacto

        // Acentos oro — exactos del brand kit
        gold: {
          DEFAULT: "#D8C29C",  // Oro suave — UI y botón primario
          soft:    "#D8C29C",
          deep:    "#B89D70",  // Oro profundo — hover, énfasis
          bright:  "#E5CE9F",  // Oro brillante — destellos
        },

        // Superficies derivadas de la obsidiana
        surface: {
          DEFAULT: "#14161C",
          elevated:"#1E2128",
          hover:   "#2A2E38",
        },

        // Bordes derivados del grafito
        border: {
          DEFAULT: "#2A2E38",
          soft:    "#1A1C22",
          strong:  "#3A3F4B",
        },

        // Variante clara alternativa
        paper: "#F5EFE3",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        serif: ["var(--font-playfair)", "Georgia", "serif"],
      },
      fontSize: {
        // Base 16px — escala modular del sistema visual
        // Títulos con clamp(): escalan con fluidez. El MÁXIMO conserva el tamaño
        // desktop aprobado; el mínimo evita que el titular desborde en móvil.
        display:  ["clamp(2.25rem, 7vw, 3.5rem)",     { lineHeight: "1.1",  letterSpacing: "-0.02em", fontWeight: "700" }], // 36 → 56px
        "h1":     ["clamp(1.875rem, 5.2vw, 2.75rem)", { lineHeight: "1.15", letterSpacing: "-0.02em", fontWeight: "700" }], // 30 → 44px
        "h2":     ["clamp(1.625rem, 4vw, 2rem)",      { lineHeight: "1.2",  letterSpacing: "-0.01em", fontWeight: "700" }], // 26 → 32px
        "h3":     ["clamp(1.3125rem, 3vw, 1.5rem)",   { lineHeight: "1.3",  letterSpacing: "0",       fontWeight: "600" }], // 21 → 24px
        "body-l": ["clamp(1.125rem, 2.2vw, 1.25rem)", { lineHeight: "1.65", letterSpacing: "0",       fontWeight: "400" }], // 18 → 20px
        "body":   ["1rem",     { lineHeight: "1.65", letterSpacing: "0",       fontWeight: "400" }], // 16px
        "small":  ["0.875rem", { lineHeight: "1.5",  letterSpacing: "0",       fontWeight: "400" }], // 14px
        "caption":["0.75rem",  { lineHeight: "1.4",  letterSpacing: "0.05em",  fontWeight: "500" }], // 12px
      },
      borderRadius: {
        DEFAULT: "6px",
        card: "10px",
        pill: "9999px",
      },
      boxShadow: {
        card:    "0 1px 3px rgba(0,0,0,0.3)",
        "card-h":"0 4px 12px rgba(0,0,0,0.35)",
        lifted:  "0 12px 28px rgba(0,0,0,0.4)",
      },
      transitionDuration: {
        DEFAULT: "200ms",
      },
      transitionTimingFunction: {
        DEFAULT: "cubic-bezier(0.4, 0, 0.2, 1)",
      },
      backgroundImage: {
        // Gradiente de marca — oros exactos del brand kit aprobado
        "gold-gradient":
          "linear-gradient(135deg, #E5CE9F 0%, #D8C29C 40%, #B89D70 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
