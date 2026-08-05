const AULENTRA_URL =
  process.env.NEXT_PUBLIC_AULENTRA_URL ?? "http://localhost:3001";

/**
 * Landing Noventor — rediseño institucional (2026-04-24).
 *
 * Reposicionamiento: de "empresa que vende software" a "holding que construye sistemas".
 * Copy sobrio y ejecutivo, sin marketing. Tesis central: sistemas, no herramientas.
 */
export const landing = {
  hero: {
    eyebrow: "Holding tecnológico",
    headline: "Construimos sistemas. No herramientas.",
    subtitle:
      "Noventor diseña y opera la infraestructura sobre la que distintos sectores trabajan. Cada sistema nace de una necesidad real, no de una oportunidad de mercado.",
    ctaPrimary: { label: "Explorar herramientas", href: "/herramientas" },
    ctaSecondary: { label: "Hablar con nosotros", href: "/contacto" },
    // Tagline contextual que acompaña el visual del ecosistema (lado derecho)
    ecosystemTagline: "Un sistema central. Múltiples soluciones.",
  },

  herramientas: {
    eyebrow: "Nuestras herramientas",
    headline: "Investigación antes que mercado.",
    subtitle:
      "Cada herramienta nace de una investigación real, no de una oportunidad de mercado.",
    tools: [
      {
        status: "active" as const,
        sector: "Educación",
        name: "Aulentra",
        tagline: "Sistema operativo académico para instituciones y formadores.",
        description:
          "Gestión académica, seguimiento, comunicación y analítica dentro de una misma infraestructura institucional.",
        href: AULENTRA_URL,
        cta: "Conocer Aulentra",
      },
      {
        status: "soon" as const,
        sector: "En investigación",
        name: "Próximamente",
        tagline: "Una nueva necesidad. Un nuevo sistema.",
        description:
          "Noventor investiga continuamente nuevas problemáticas. Cuando el sistema esté listo, lo conocerás aquí.",
        href: null,
        cta: null,
      },
      {
        status: "soon" as const,
        sector: "En investigación",
        name: "Próximamente",
        tagline: "El ecosistema crece cuando el problema lo justifica.",
        description:
          "No construimos sistemas por construirlos. Cada solución nace de una investigación estructural.",
        href: null,
        cta: null,
      },
    ],
    link: { label: "Ver todas las herramientas", href: "/herramientas" },
  },

  // Puente hacia /capacidades. Resuelve el vacío del visitante cuyo sector
  // todavía no tiene una herramienta del ecosistema.
  capacidades: {
    eyebrow: "Capacidades",
    headline: "Cuando el problema todavía no tiene herramienta.",
    body: "Las herramientas resuelven el problema de un sector. Las capacidades resuelven el problema de una organización.",
    verbos: ["Comprender", "Diseñar", "Automatizar", "Conectar", "Desarrollar"],
    link: { label: "Ver capacidades", href: "/capacidades" },
  },

  porQue: {
    eyebrow: "Por qué Noventor",
    headline: "Tres principios. Sin excepciones.",
    items: [
      {
        icon: "integration",
        title: "Integración estructural",
        body: "Los sistemas de Noventor no se conectan entre sí. Comparten una misma base desde su diseño. Nada se fuerza. Nada vive aislado.",
      },
      {
        icon: "support",
        title: "Acompañamiento directo",
        body: "No un ticket de soporte. Una persona que conoce tu caso. Cada organización trabaja con el equipo que construyó lo que usa.",
      },
      {
        icon: "scale",
        title: "Escala multisector",
        body: "Construidos para crecer sin cambiar de plataforma. Desde una organización hasta miles, en múltiples sectores.",
      },
    ],
  },

  nosotros: {
    eyebrow: "Quiénes somos",
    headline: "Noventor no nace solo para desarrollar software. Nace para construir la capacidad que las organizaciones necesitan para crecer.",
    body: "Surge de una forma rigurosa de abordar los problemas de las organizaciones: comprenderlos en profundidad antes de proponer una solución. Partimos de una convicción — una organización no necesita más sistemas, sino sistemas que amplíen su capacidad de coordinar, decidir y crecer sin multiplicar su complejidad. Esa es la infraestructura que diseñamos, y la sostiene un equipo que comparte el mismo criterio.",
    link: { label: "Conozca al equipo", href: "/nosotros" },
    team: [
      { name: "Miguel Angel Higuera Duque", role: "CEO", photo: "/equipo/miguel-higuera.jpg", position: "center 25%", scale: 1, origin: "center 25%" },
      { name: "Samuel Felipe Muñoz Borbón", role: "CPO", photo: "/equipo/samuel-munoz.jpg", position: "center top", scale: 1.38, origin: "center 8%" },
      { name: "Ingrid Maritza Muñoz Rubio", role: "COO", photo: "/equipo/ingrid-munoz.jpg", position: "55% 35%", scale: 1.12, origin: "55% 30%" },
    ],
  },

  cta: {
    eyebrow: "Nuestra forma de trabajar",
    headlineLines: [
      "Las organizaciones no necesitan más herramientas.",
      "Necesitan sistemas que funcionen.",
    ],
    emphasis: "Noventor construye esos sistemas.",
    subtitle:
      "Empieza conociendo Aulentra, el primer sistema en operación del ecosistema Noventor.",
    tool: {
      status: "Sector activo · Educación",
      name: "Aulentra",
      tagline: "Sistema operativo académico",
      cta: { label: "Conocer Aulentra →", href: AULENTRA_URL },
    },
    secondary: { label: "Hablar con nosotros", href: "/contacto" },
  },
} as const;
