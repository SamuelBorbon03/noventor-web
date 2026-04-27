/**
 * Seed de datos mock para el Portal Empresarial de Noventor.
 * Tres perfiles de ejemplo que cubren distintas matrices de permisos.
 *
 * La selección del perfil tras login se hace por match de dominio del correo
 * corporativo (ver mockAuthenticateFull en noventor-auth.ts).
 *
 * Este mock existe SOLO para Fase 1 UI. Fase 2 lo reemplaza por backend real.
 */

export type NoventorRole = "admin_org" | "admin_finance" | "user";

export interface NoventorUser {
  email: string;
  name: string;
  initials: string;
  roles: NoventorRole[];
  /** herramientas a las que el usuario tiene licencia en esta organización */
  licensedTools: string[];
}

export type ToolStatus = "licensed" | "contracted_no_license" | "not_contracted" | "coming_soon";

export interface OrganizationTool {
  id: string;
  name: string;
  tagline: string;
  /** URL destino del SSO cuando el usuario pulse "Abrir" (placeholder en Fase 1) */
  openUrl: string;
  /** cuántas licencias consume la organización vs. cuántas tiene contratadas */
  licensesUsed: number;
  licensesTotal: number;
  /** acciones pendientes que dispararían badge numérico en la card */
  pendingActions: number;
}

export interface AccountManager {
  name: string;
  role: string;
  email: string;
  phone: string;
  initials: string;
}

/* ------------------------------------------------------------------
   Tipos extendidos para bloques 3-6 (identidad, contrato, gestor, ecosistema)
   ------------------------------------------------------------------ */

export type PortalUserStatus = "active" | "pending" | "deactivated";

export interface PortalUser {
  email: string;
  name: string;
  initials: string;
  roles: NoventorRole[];
  status: PortalUserStatus;
  /** herramientas del ecosistema Noventor con licencia asignada */
  licensedTools: string[];
}

export type SSOProviderId = "google" | "microsoft" | "saml";
export type SSOStatus = "connected" | "not_configured" | "error";

export interface SSOIntegration {
  provider: SSOProviderId;
  name: string;
  status: SSOStatus;
  /** dominio primario sincronizado cuando está conectado */
  tenant?: string;
  lastSyncDate?: string;
  syncedUsers?: number;
}

export type InvoiceStatus = "paid" | "pending" | "overdue";

export interface ContractInvoice {
  id: string;
  date: string;
  amount: string;
  status: InvoiceStatus;
  concept: string;
}

export interface ContractDetail {
  priceMonthly: string;
  priceYearly: string;
  billingCadence: "monthly" | "yearly";
  paymentMethod: string;
  invoices: ContractInvoice[];
  /** fecha de inicio del contrato actual */
  startDate: string;
}

export type ManagerAvailability = "available" | "out_of_office";

export interface ManagerConversation {
  date: string;
  subject: string;
  lastMessageFromClient: boolean;
  preview: string;
}

export type EcosystemCategory = "new_tool" | "improvement" | "event" | "note";

export interface EcosystemItem {
  id: string;
  date: string;
  category: EcosystemCategory;
  title: string;
  summary: string;
  relatedTool?: string;
}

export interface Organization {
  id: string;
  name: string;
  /** iniciales para mostrar si no hay logo cargado */
  initials: string;
  plan: string;
  renewalDate: string;
  tools: OrganizationTool[];
  accountManager: AccountManager;

  /* extensiones bloques 3-5 */
  portalUsers: PortalUser[];
  ssoIntegrations: SSOIntegration[];
  allowedDomains: string[];
  contract: ContractDetail;
  managerAvailability: ManagerAvailability;
  managerConversations: ManagerConversation[];
}

/* ------------------------------------------------------------------
   Herramienta Aulentra — compartida por las tres organizaciones demo
   con configuración distinta de licencias.
   ------------------------------------------------------------------ */
function aulentraTool(licensesUsed: number, licensesTotal: number, pending = 0): OrganizationTool {
  return {
    id: "aulentra",
    name: "Aulentra",
    tagline: "Sistema operativo académico",
    openUrl: "https://aulentra.com",
    licensesUsed,
    licensesTotal,
    pendingActions: pending,
  };
}

/* ------------------------------------------------------------------
   Gestores Noventor — uno por organización.
   ------------------------------------------------------------------ */
const MANAGER_ANA: AccountManager = {
  name: "Ana Martínez",
  role: "Account Manager · Noventor",
  email: "ana.martinez@noventor.com",
  phone: "+57 300 000 0000",
  initials: "AM",
};

const MANAGER_DAVID: AccountManager = {
  name: "David Castro",
  role: "Account Manager · Noventor",
  email: "david.castro@noventor.com",
  phone: "+57 300 000 0001",
  initials: "DC",
};

/* ------------------------------------------------------------------
   Overrides de usuario por email — datos personales específicos
   (nombre completo + cargo) que no se pueden derivar del email.
   Si un email no está aquí, se usan valores derivados automáticamente.
   ------------------------------------------------------------------ */
export interface UserOverride {
  fullName: string;
  cargo: string;
}

const USER_OVERRIDES: Record<string, UserOverride> = {
  "miguel@colegiosanjose.edu.co": {
    fullName: "Miguel Rodríguez",
    cargo: "Director de Tecnología",
  },
  "juan@fundacionaprende.org": {
    fullName: "Juan Ramírez",
    cargo: "Coordinador Pedagógico",
  },
  "ana@academialuna.edu": {
    fullName: "Ana Vargas",
    cargo: "Directora Académica",
  },
};

export function resolveUserOverride(email: string): UserOverride | null {
  return USER_OVERRIDES[email.trim().toLowerCase()] ?? null;
}

/* ------------------------------------------------------------------
   Tres organizaciones de ejemplo, indexadas por dominio corporativo.
   ------------------------------------------------------------------ */
interface OrganizationSeed {
  organization: Organization;
  /** roles Noventor por defecto para el primer usuario que acceda con este dominio */
  defaultRoles: NoventorRole[];
}

/* ---- helpers para construir usuarios del portal ----- */
function u(email: string, name: string, roles: NoventorRole[], status: PortalUserStatus = "active", tools: string[] = ["aulentra"]): PortalUser {
  const parts = name.trim().split(/\s+/);
  const initials = parts.length === 1
    ? parts[0].slice(0, 2).toUpperCase()
    : (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  return { email, name, initials, roles, status, licensedTools: tools };
}

const SEED_BY_DOMAIN: Record<string, OrganizationSeed> = {
  // Colegio San José — usuario full admin (org + finance)
  "colegiosanjose.edu.co": {
    organization: {
      id: "colegio-san-jose",
      name: "Colegio San José",
      initials: "CSJ",
      plan: "Aulentra · Plan Institucional",
      renewalDate: "15 de diciembre de 2026",
      tools: [aulentraTool(148, 200, 2)],
      accountManager: MANAGER_ANA,
      portalUsers: [
        u("miguel@colegiosanjose.edu.co", "Miguel Rodríguez", ["admin_org", "admin_finance"], "active"),
        u("laura@colegiosanjose.edu.co", "Laura Gómez", ["admin_org"], "active"),
        u("carlos@colegiosanjose.edu.co", "Carlos Ruiz", ["user"], "active"),
        u("marta@colegiosanjose.edu.co", "Marta Silva", ["user"], "active"),
        u("pedro@colegiosanjose.edu.co", "Pedro López", ["user"], "pending", []),
        u("rosa@colegiosanjose.edu.co", "Rosa Méndez", ["user"], "deactivated", []),
      ],
      ssoIntegrations: [
        { provider: "google", name: "Google Workspace", status: "connected", tenant: "colegiosanjose.edu.co", lastSyncDate: "21 de abril de 2026", syncedUsers: 184 },
        { provider: "microsoft", name: "Microsoft 365", status: "not_configured" },
        { provider: "saml", name: "SAML 2.0 genérico", status: "not_configured" },
      ],
      allowedDomains: ["colegiosanjose.edu.co", "docentes.colegiosanjose.edu.co"],
      contract: {
        priceMonthly: "€2.400 / mes",
        priceYearly: "€26.400 / año",
        billingCadence: "yearly",
        paymentMethod: "Transferencia bancaria · Bancolombia",
        startDate: "15 de diciembre de 2024",
        invoices: [
          { id: "inv-csj-2025-dic", date: "15 dic 2025", amount: "€26.400,00", status: "paid", concept: "Renovación anual Aulentra · 200 licencias" },
          { id: "inv-csj-2024-dic", date: "15 dic 2024", amount: "€24.000,00", status: "paid", concept: "Contratación anual Aulentra · 200 licencias" },
        ],
      },
      managerAvailability: "available",
      managerConversations: [
        { date: "18 abr 2026", subject: "Ampliación de licencias para 2026-2027", lastMessageFromClient: false, preview: "Hola Miguel, te preparé la propuesta con 50 licencias adicionales…" },
        { date: "10 abr 2026", subject: "Invitación a webinar · Nuevas evaluaciones en Aulentra", lastMessageFromClient: false, preview: "Queremos compartirte cómo funcionan las rúbricas…" },
        { date: "3 abr 2026", subject: "Confirmación renovación 2026", lastMessageFromClient: true, preview: "Todo confirmado por nuestra parte, avanzamos con la renovación." },
      ],
    },
    defaultRoles: ["admin_org", "admin_finance"],
  },

  // Fundación Aprende — usuario estándar sin permisos de gestión
  "fundacionaprende.org": {
    organization: {
      id: "fundacion-aprende",
      name: "Fundación Aprende",
      initials: "FA",
      plan: "Aulentra · Plan Institucional",
      renewalDate: "30 de junio de 2026",
      tools: [aulentraTool(42, 80)],
      accountManager: MANAGER_DAVID,
      portalUsers: [
        u("juan@fundacionaprende.org", "Juan Ramírez", ["user"], "active"),
        u("sofia@fundacionaprende.org", "Sofía Torres", ["admin_org", "admin_finance"], "active"),
        u("diego@fundacionaprende.org", "Diego Herrera", ["user"], "active"),
      ],
      ssoIntegrations: [
        { provider: "google", name: "Google Workspace", status: "not_configured" },
        { provider: "microsoft", name: "Microsoft 365", status: "connected", tenant: "fundacionaprende.org", lastSyncDate: "19 de abril de 2026", syncedUsers: 52 },
        { provider: "saml", name: "SAML 2.0 genérico", status: "not_configured" },
      ],
      allowedDomains: ["fundacionaprende.org"],
      contract: {
        priceMonthly: "€960 / mes",
        priceYearly: "€10.560 / año",
        billingCadence: "monthly",
        paymentMethod: "Tarjeta Visa •••• 8821",
        startDate: "30 de junio de 2024",
        invoices: [
          { id: "inv-fa-2026-abr", date: "1 abr 2026", amount: "€960,00", status: "paid", concept: "Mensualidad abril 2026 · 80 licencias" },
          { id: "inv-fa-2026-mar", date: "1 mar 2026", amount: "€960,00", status: "paid", concept: "Mensualidad marzo 2026 · 80 licencias" },
          { id: "inv-fa-2026-feb", date: "1 feb 2026", amount: "€960,00", status: "paid", concept: "Mensualidad febrero 2026 · 80 licencias" },
          { id: "inv-fa-2026-ene", date: "1 ene 2026", amount: "€960,00", status: "paid", concept: "Mensualidad enero 2026 · 80 licencias" },
        ],
      },
      managerAvailability: "out_of_office",
      managerConversations: [
        { date: "15 abr 2026", subject: "Consulta sobre ampliación de plan", lastMessageFromClient: false, preview: "Estoy fuera hasta el 22 de abril. Te responderé a la vuelta." },
        { date: "2 abr 2026", subject: "Confirmación pago mensualidad abril", lastMessageFromClient: false, preview: "Confirmamos recepción del pago correspondiente a abril 2026." },
      ],
    },
    defaultRoles: ["user"],
  },

  // Academia Luna — admin_org pero NO admin_finance
  "academialuna.edu": {
    organization: {
      id: "academia-luna",
      name: "Academia Luna",
      initials: "AL",
      plan: "Aulentra · Plan Formador",
      renewalDate: "5 de marzo de 2027",
      tools: [aulentraTool(12, 20, 1)],
      accountManager: MANAGER_ANA,
      portalUsers: [
        u("ana@academialuna.edu", "Ana Vargas", ["admin_org"], "active"),
        u("roberto@academialuna.edu", "Roberto Flores", ["admin_finance"], "active"),
      ],
      ssoIntegrations: [
        { provider: "google", name: "Google Workspace", status: "error", tenant: "academialuna.edu" },
        { provider: "microsoft", name: "Microsoft 365", status: "not_configured" },
        { provider: "saml", name: "SAML 2.0 genérico", status: "not_configured" },
      ],
      allowedDomains: ["academialuna.edu"],
      contract: {
        priceMonthly: "€240 / mes",
        priceYearly: "€2.640 / año",
        billingCadence: "monthly",
        paymentMethod: "PSE · Bancolombia",
        startDate: "5 de marzo de 2025",
        invoices: [
          { id: "inv-al-2026-abr", date: "5 abr 2026", amount: "€240,00", status: "paid", concept: "Mensualidad abril 2026 · 20 licencias" },
          { id: "inv-al-2026-mar", date: "5 mar 2026", amount: "€240,00", status: "paid", concept: "Mensualidad marzo 2026 · 20 licencias" },
          { id: "inv-al-2026-feb", date: "5 feb 2026", amount: "€240,00", status: "paid", concept: "Mensualidad febrero 2026 · 20 licencias" },
          { id: "inv-al-2026-ene", date: "5 ene 2026", amount: "€240,00", status: "pending", concept: "Mensualidad enero 2026 · 20 licencias" },
        ],
      },
      managerAvailability: "available",
      managerConversations: [
        { date: "20 abr 2026", subject: "Error de sincronización SSO Google", lastMessageFromClient: true, preview: "Ana, hay un error en la integración con Google Workspace. ¿Podemos agendar?" },
        { date: "12 abr 2026", subject: "Sugerencia de plan Institucional", lastMessageFromClient: false, preview: "Con el crecimiento previsto, el Plan Institucional podría tener más sentido…" },
      ],
    },
    defaultRoles: ["admin_org"],
  },
};

/* ------------------------------------------------------------------
   Feed de Ecosistema Noventor — compartido entre todas las orgs.
   ------------------------------------------------------------------ */
export const ECOSYSTEM_FEED: EcosystemItem[] = [
  {
    id: "eco-2026-04-aul-rubricas",
    date: "2026-04-20",
    category: "improvement",
    title: "Nuevas rúbricas de evaluación en Aulentra",
    summary: "El módulo de evaluación incorpora rúbricas configurables por institución. Los docentes pueden definir criterios, pesos y niveles de logro sin salir del flujo de corrección.",
    relatedTool: "Aulentra",
  },
  {
    id: "eco-2026-04-identity-broker",
    date: "2026-04-15",
    category: "improvement",
    title: "Portal Empresarial más rápido",
    summary: "Mejoras de rendimiento en la carga del portal empresarial: reducción del 40% en el tiempo de primera pantalla.",
  },
  {
    id: "eco-2026-04-webinar",
    date: "2026-04-10",
    category: "event",
    title: "Webinar · Gestión académica sin fricciones",
    summary: "Sesión en vivo con el equipo de producto de Aulentra. Miércoles 24 de abril, 10:00 COT. Plazas limitadas a 100 asistentes.",
    relatedTool: "Aulentra",
  },
  {
    id: "eco-2026-04-integrations",
    date: "2026-04-05",
    category: "note",
    title: "Integraciones SSO: notas de diseño",
    summary: "Principios que guían nuestras integraciones de identidad: menos fricción, más control para los administradores, cero duplicación de datos.",
  },
  {
    id: "eco-2026-03-new-pricing",
    date: "2026-03-28",
    category: "note",
    title: "Nuevo esquema de precios institucional 2026",
    summary: "Actualización de los planes institucionales con precios ajustados por volumen. Los contratos vigentes mantienen sus condiciones hasta su renovación.",
  },
  {
    id: "eco-2026-03-data-residency",
    date: "2026-03-20",
    category: "improvement",
    title: "Residencia de datos configurable",
    summary: "Las organizaciones pueden ahora elegir la región donde se almacenan los datos de la plataforma (UE, US, LATAM-Sur).",
  },
  {
    id: "eco-2026-03-reporting",
    date: "2026-03-12",
    category: "improvement",
    title: "Informes académicos exportables",
    summary: "Exportación en PDF y CSV de los informes de desempeño académico con diseño institucional aplicado automáticamente.",
    relatedTool: "Aulentra",
  },
  {
    id: "eco-2026-02-roadmap",
    date: "2026-02-28",
    category: "note",
    title: "Roadmap del ecosistema Noventor",
    summary: "Principios metodológicos detrás de las decisiones de producto del ecosistema durante 2026. Qué priorizamos, qué posponemos y por qué.",
  },
  {
    id: "eco-2026-02-event-bogota",
    date: "2026-02-15",
    category: "event",
    title: "Meet-up Noventor · Bogotá",
    summary: "Encuentro presencial con clientes del ecosistema. Conversatorios sobre transformación digital en educación.",
  },
];

/**
 * Resuelve organización + roles a partir del dominio corporativo del email.
 * Si el dominio no coincide con ninguna semilla, devuelve un perfil genérico
 * creado dinámicamente (útil para demos con correos arbitrarios autorizados).
 */
export function resolveSeedByEmail(email: string): OrganizationSeed {
  const domain = email.trim().toLowerCase().split("@")[1] ?? "";
  const exact = SEED_BY_DOMAIN[domain];
  if (exact) return exact;

  // fallback genérico: el correo entra al whitelist pero no hay org semillada.
  // Construimos una organización a partir del propio dominio para que la demo
  // nunca se rompa visualmente.
  const orgSlug = domain.split(".")[0] ?? "organizacion";
  const orgName = orgSlug.charAt(0).toUpperCase() + orgSlug.slice(1);
  const orgInitials = orgName.slice(0, 2).toUpperCase();
  return {
    organization: {
      id: orgSlug,
      name: orgName,
      initials: orgInitials,
      plan: "Aulentra · Plan Institucional",
      renewalDate: "Sin datos",
      tools: [aulentraTool(10, 50)],
      accountManager: MANAGER_ANA,
      portalUsers: [],
      ssoIntegrations: [
        { provider: "google", name: "Google Workspace", status: "not_configured" },
        { provider: "microsoft", name: "Microsoft 365", status: "not_configured" },
        { provider: "saml", name: "SAML 2.0 genérico", status: "not_configured" },
      ],
      allowedDomains: [domain],
      contract: {
        priceMonthly: "Sin datos",
        priceYearly: "Sin datos",
        billingCadence: "monthly",
        paymentMethod: "Sin método registrado",
        startDate: "Sin datos",
        invoices: [],
      },
      managerAvailability: "available",
      managerConversations: [],
    },
    defaultRoles: ["user"],
  };
}

/* ------------------------------------------------------------------
   Helpers de presentación para los bloques 3-6.
   ------------------------------------------------------------------ */
export function categoryLabel(cat: EcosystemCategory): string {
  const map: Record<EcosystemCategory, string> = {
    new_tool: "Nueva herramienta",
    improvement: "Mejora",
    event: "Evento",
    note: "Nota de producto",
  };
  return map[cat];
}

export function invoiceStatusLabel(s: InvoiceStatus): string {
  return s === "paid" ? "Pagada" : s === "pending" ? "Pendiente" : "Vencida";
}

export function ssoStatusLabel(s: SSOStatus): string {
  return s === "connected" ? "Conectado" : s === "error" ? "Error de sincronización" : "No configurado";
}

export function userStatusLabel(s: PortalUserStatus): string {
  return s === "active" ? "Activo" : s === "pending" ? "Invitación pendiente" : "Desactivado";
}

/** Deriva iniciales (2 letras) del nombre visible del usuario. */
export function userInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

/** Formatea roles Noventor a label corto legible. */
export function roleLabel(roles: NoventorRole[]): string {
  if (roles.includes("admin_org") && roles.includes("admin_finance")) return "Administración completa";
  if (roles.includes("admin_org")) return "Administrador de organización";
  if (roles.includes("admin_finance")) return "Administrador financiero";
  return "Usuario";
}
