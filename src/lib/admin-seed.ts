/**
 * admin-seed — datos mock del panel /admin de Noventor.
 *
 * Fuente de verdad provisional para KPIs, suscripciones, herramientas y finanzas.
 * Cuando se habilite backend (flag ADMIN_BACKEND_ENABLED), se sustituirá por
 * queries reales conservando los mismos tipos.
 *
 * Convenciones:
 *  - Moneda: COP ($). Si cambia, basta con ajustar `CURRENCY` y `CURRENCY_LOCALE`.
 *  - Fechas: ISO 8601 (YYYY-MM-DD).
 *  - Mes actual referencia: 2026-04 (a 2026-04-23, mes en curso).
 */

export const CURRENCY = "$";
export const CURRENCY_LOCALE = "es-CO";

/* ------------------------------------------------------------------
   KPIs principales del Dashboard (mes en curso vs mes anterior)
   ------------------------------------------------------------------ */

export interface DashboardKpi {
  label: string;
  value: string;
  delta?: string;
  trend: "up" | "down" | "flat";
  hint: string;
}

export const dashboardKpis: DashboardKpi[] = [
  {
    label: "Ingresos mes",
    value: "$ 112.000.000",
    delta: "+12.4% vs mar.",
    trend: "up",
    hint: "Abril en curso · proyección $128.000.000",
  },
  {
    label: "Suscripciones activas",
    value: "184",
    delta: "+9 netas",
    trend: "up",
    hint: "Instituciones + formadores",
  },
  {
    label: "Nuevos este mes",
    value: "+14",
    delta: "mejor mes del trimestre",
    trend: "up",
    hint: "Altas antes del 23 abr.",
  },
  {
    label: "Churn rate",
    value: "2.7%",
    delta: "−0.4 pts vs mar.",
    trend: "down",
    hint: "Objetivo interno: < 3%",
  },
];

/* ------------------------------------------------------------------
   Ingresos últimos 12 meses — línea por herramienta
   Mes 0 = mayo 2025, mes 11 = abril 2026 (parcial).
   ------------------------------------------------------------------ */

export interface RevenueSeries {
  id: string;
  label: string;
  color: string;
  points: number[]; // COP por mes
}

export const revenueMonths12 = [
  "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic", "Ene", "Feb", "Mar", "Abr",
];

export const revenueSeries12m: RevenueSeries[] = [
  {
    id: "aulentra",
    label: "Aulentra",
    color: "#4F46E5",
    points: [
      35_000_000,  39_000_000,  42_000_000,  49_000_000,
      55_000_000,  60_000_000,  67_000_000,  76_000_000,
      82_000_000,  90_000_000, 100_000_000, 112_000_000,
    ],
  },
  {
    id: "other",
    label: "Otras herramientas",
    color: "#6B7280",
    points: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  },
];

/* ------------------------------------------------------------------
   Suscripciones últimos 6 meses — barras apiladas por estado
   Mes 0 = nov 2025, mes 5 = abril 2026.
   ------------------------------------------------------------------ */

export interface SubscriptionMonth {
  label: string;
  activas: number; // activas al cierre del mes
  nuevas: number;  // altas en el mes
  canceladas: number; // bajas en el mes
}

export const subscriptions6m: SubscriptionMonth[] = [
  { label: "Nov", activas: 132, nuevas: 11, canceladas: 4 },
  { label: "Dic", activas: 141, nuevas: 13, canceladas: 4 },
  { label: "Ene", activas: 152, nuevas: 14, canceladas: 3 },
  { label: "Feb", activas: 163, nuevas: 14, canceladas: 3 },
  { label: "Mar", activas: 175, nuevas: 15, canceladas: 3 },
  { label: "Abr", activas: 184, nuevas: 14, canceladas: 5 },
];

/* ------------------------------------------------------------------
   Herramienta · Aulentra (detalle de la sección Herramientas)
   ------------------------------------------------------------------ */

export interface ToolDetail {
  slug: string;
  name: string;
  status: "activa" | "investigacion";
  subscriptions: {
    active: number;
    new: number;
    canceled: number;
  };
  revenue: {
    thisMonth: number;
    deltaPct: number;      // vs mes anterior
    annualProjection: number;
  };
  technical: {
    uptimePct: number;
    lastIncident: string;   // ej: "hace 47 días"
    nextMaintenance: string; // ej: "2026-05-04"
  };
  growth6m: number[]; // suscripciones activas mensuales últimos 6m
  health: {
    capacityUtilization: number; // 0-100 · % capacidad licencias usada
    paymentsOnTime: number;      // 0-100
    openTickets: number;         // pendientes
  };
}

export const aulentraTool: ToolDetail = {
  slug: "aulentra",
  name: "Aulentra",
  status: "activa",
  subscriptions: {
    active: 184,
    new: 14,
    canceled: 5,
  },
  revenue: {
    thisMonth: 112_000_000,
    deltaPct: 12.4,
    annualProjection: 1_340_000_000,
  },
  technical: {
    uptimePct: 99.82,
    lastIncident: "hace 47 días",
    nextMaintenance: "2026-05-04",
  },
  growth6m: [132, 141, 152, 163, 175, 184],
  health: {
    capacityUtilization: 62,
    paymentsOnTime: 96,
    openTickets: 3,
  },
};

/* ------------------------------------------------------------------
   Finanzas — ingresos/egresos anuales, facturas, vencimientos
   ------------------------------------------------------------------ */

export interface Invoice {
  id: string;
  org: string;
  tool: string;
  amount: number;
  dueDate: string; // ISO
  status: "pendiente" | "vencida" | "enviada";
}

export interface PastInvoice {
  id: string;
  date: string;
  org: string;
  tool: string;
  concept: string;
  amount: number;
  paid: boolean;
}

export interface Deadline {
  id: string;
  org: string;
  tool: string;
  concept: string;
  amount: number;
  daysRemaining: number; // negativo = vencida
}

export const financeSummary = {
  yearIncomeAccumulated: 388_800_000,  // ene→abr 2026
  yearExpenses:           85_000_000,  // infra + ops
  netMargin:             303_800_000,
  marginPct: 78.1,
};

export const openInvoices: Invoice[] = [
  { id: "INV-2026-114", org: "Colegio San José",         tool: "Aulentra", amount: 6_500_000, dueDate: "2026-04-30", status: "pendiente" },
  { id: "INV-2026-115", org: "Instituto Norandino",      tool: "Aulentra", amount: 4_000_000, dueDate: "2026-05-05", status: "enviada" },
  { id: "INV-2026-116", org: "Academia Laurel",          tool: "Aulentra", amount: 2_800_000, dueDate: "2026-05-10", status: "enviada" },
  { id: "INV-2026-109", org: "Colegio Los Almendros",    tool: "Aulentra", amount: 3_300_000, dueDate: "2026-04-15", status: "vencida" },
  { id: "INV-2026-118", org: "Formadora M. Quintero",    tool: "Aulentra", amount:   350_000, dueDate: "2026-05-18", status: "enviada" },
];

export const invoiceHistory: PastInvoice[] = [
  { id: "INV-2026-113", date: "2026-04-10", org: "Colegio San José",      tool: "Aulentra", concept: "Suscripción anual Aulentra · tramo 1", amount: 6_500_000, paid: true  },
  { id: "INV-2026-112", date: "2026-04-08", org: "Instituto Norandino",   tool: "Aulentra", concept: "Suscripción mensual Aulentra",         amount: 4_000_000, paid: true  },
  { id: "INV-2026-111", date: "2026-04-03", org: "Academia Laurel",       tool: "Aulentra", concept: "Suscripción mensual Aulentra",         amount: 2_800_000, paid: true  },
  { id: "INV-2026-110", date: "2026-03-28", org: "Colegio Los Almendros", tool: "Aulentra", concept: "Ampliación de licencias (+25 alumnos)",amount: 3_300_000, paid: false },
  { id: "INV-2026-108", date: "2026-03-20", org: "Formadora R. Pineda",   tool: "Aulentra", concept: "Suscripción mensual Aulentra · Solo",  amount:   220_000, paid: true  },
  { id: "INV-2026-107", date: "2026-03-15", org: "Instituto Norandino",   tool: "Aulentra", concept: "Suscripción mensual Aulentra",         amount: 4_000_000, paid: true  },
  { id: "INV-2026-106", date: "2026-03-10", org: "Colegio San José",      tool: "Aulentra", concept: "Suscripción mensual Aulentra",         amount: 6_500_000, paid: true  },
];

export const upcomingDeadlines: Deadline[] = [
  { id: "DL-01", org: "Colegio Los Almendros", tool: "Aulentra", concept: "Factura INV-109 vencida",   amount: 3_300_000, daysRemaining: -8 },
  { id: "DL-02", org: "Colegio San José",      tool: "Aulentra", concept: "Vencimiento INV-114",       amount: 6_500_000, daysRemaining: 7 },
  { id: "DL-03", org: "Instituto Norandino",   tool: "Aulentra", concept: "Vencimiento INV-115",       amount: 4_000_000, daysRemaining: 12 },
  { id: "DL-04", org: "Academia Laurel",       tool: "Aulentra", concept: "Vencimiento INV-116",       amount: 2_800_000, daysRemaining: 17 },
  { id: "DL-05", org: "Formadora M. Quintero", tool: "Aulentra", concept: "Vencimiento INV-118",       amount:   350_000, daysRemaining: 25 },
];

/* ------------------------------------------------------------------
   Bandeja — leads recibidos desde /contacto
   ------------------------------------------------------------------ */

export type LeadMotivo = "aulentra" | "partnership" | "inversion" | "prensa" | "otro";
export type LeadStatus = "nuevo" | "respondido" | "seguimiento" | "cerrado";

export interface Lead {
  id: string;
  name: string;
  email: string;
  organization: string;
  motivo: LeadMotivo;
  status: LeadStatus;
  receivedAt: string;   // ISO datetime
  message: string;
}

export const inboxLeads: Lead[] = [
  {
    id: "LEAD-042",
    name: "María Fernanda Restrepo",
    email: "mfernanda@colegiosantaisabel.edu.co",
    organization: "Colegio Santa Isabel",
    motivo: "aulentra",
    status: "nuevo",
    receivedAt: "2026-04-22T16:41:00",
    message: "Gestionamos 480 estudiantes y queremos evaluar Aulentra para el segundo semestre. ¿Podemos agendar una llamada esta semana?",
  },
  {
    id: "LEAD-041",
    name: "Carlos Henao",
    email: "chenao@grupoeduca.lat",
    organization: "Grupo Educa LAT",
    motivo: "partnership",
    status: "respondido",
    receivedAt: "2026-04-21T11:15:00",
    message: "Somos operadores de 7 instituciones en Colombia y Ecuador. Nos interesa explorar una alianza estratégica con Aulentra como plataforma base.",
  },
  {
    id: "LEAD-040",
    name: "Alejandra Pinzón",
    email: "alejandra.pinzon@xvcapital.com",
    organization: "XV Capital",
    motivo: "inversion",
    status: "seguimiento",
    receivedAt: "2026-04-20T09:02:00",
    message: "Vengo siguiendo Noventor desde el lanzamiento de Aulentra. ¿Estarían abiertos a una conversación sobre seed / pre-seed para acelerar el roadmap?",
  },
  {
    id: "LEAD-039",
    name: "Juan David Torres",
    email: "jtorres@revistatech.co",
    organization: "Revista Tech Colombia",
    motivo: "prensa",
    status: "respondido",
    receivedAt: "2026-04-19T15:30:00",
    message: "Estamos preparando un especial sobre edtech latinoamericana. Nos gustaría incluir a Noventor. ¿Miguel o Samuel estarían disponibles para una entrevista de 30 min?",
  },
  {
    id: "LEAD-038",
    name: "Rodrigo Pizarro",
    email: "rpizarro@academiamaitland.cl",
    organization: "Academia Maitland",
    motivo: "aulentra",
    status: "cerrado",
    receivedAt: "2026-04-18T10:00:00",
    message: "Contratamos finalmente con otro proveedor porque Aulentra aún no tiene integración con nuestro SIS local. Gracias por el tiempo.",
  },
  {
    id: "LEAD-037",
    name: "Natalia Quiroga",
    email: "nquiroga@formadoraindependiente.co",
    organization: "Formadora independiente",
    motivo: "aulentra",
    status: "nuevo",
    receivedAt: "2026-04-23T08:25:00",
    message: "Soy tutora particular de inglés con 18 alumnos. Vi la página de Aulentra y me interesa la versión para formadores. ¿Tienen plan mensual?",
  },
  {
    id: "LEAD-036",
    name: "Sebastián Alarcón",
    email: "s.alarcon@eduvanguard.mx",
    organization: "EduVanguard",
    motivo: "otro",
    status: "seguimiento",
    receivedAt: "2026-04-17T14:00:00",
    message: "Trabajamos en asesorías académicas en México. Queremos entender si Noventor ofrece consultoría sectorial adicional a sus herramientas.",
  },
];

/* ------------------------------------------------------------------
   Alianzas & Inversión — pipeline de contactos estratégicos
   ------------------------------------------------------------------ */

export type StrategicType = "alianza" | "inversion" | "prensa";
export type PipelineStage = "descubrimiento" | "conversacion" | "propuesta" | "cerrada" | "pausada";

export interface StrategicContact {
  id: string;
  name: string;
  role: string;
  organization: string;
  type: StrategicType;
  stage: PipelineStage;
  lastInteraction: string; // ej "hace 3 días"
  notes: string;
}

export const strategicContacts: StrategicContact[] = [
  {
    id: "STR-11",
    name: "Alejandra Pinzón",
    role: "Partner · Seed stage",
    organization: "XV Capital",
    type: "inversion",
    stage: "conversacion",
    lastInteraction: "hace 2 días",
    notes: "Segunda reunión agendada para 29/04. Solicitó deck actualizado con métricas Q1.",
  },
  {
    id: "STR-10",
    name: "Carlos Henao",
    role: "CEO",
    organization: "Grupo Educa LAT",
    type: "alianza",
    stage: "propuesta",
    lastInteraction: "hace 1 día",
    notes: "Enviamos MOU borrador. Quieren clausula de exclusividad por 12 meses en Ecuador — por evaluar.",
  },
  {
    id: "STR-09",
    name: "Diana Salas",
    role: "Directora Ejecutiva",
    organization: "Red Colombiana de Colegios",
    type: "alianza",
    stage: "descubrimiento",
    lastInteraction: "hace 5 días",
    notes: "Primera reunión exploratoria. Representan 34 instituciones. Interés preliminar alto, sin compromiso.",
  },
  {
    id: "STR-08",
    name: "Juan David Torres",
    role: "Editor de tecnología",
    organization: "Revista Tech Colombia",
    type: "prensa",
    stage: "conversacion",
    lastInteraction: "hace 3 días",
    notes: "Entrevista programada para 25/04. Enviar brief con hitos del holding.",
  },
  {
    id: "STR-07",
    name: "Rafael Mendoza",
    role: "Managing Director",
    organization: "Andino Ventures",
    type: "inversion",
    stage: "pausada",
    lastInteraction: "hace 3 semanas",
    notes: "Pausaron el proceso hasta Q3. Retomar contacto en julio.",
  },
  {
    id: "STR-06",
    name: "Claudia Mejía",
    role: "Presidenta",
    organization: "Asociación de Colegios Privados",
    type: "alianza",
    stage: "cerrada",
    lastInteraction: "hace 1 mes",
    notes: "Acuerdo marco firmado. Se integra como referencia institucional. Siguiente paso: pilotos con 3 colegios miembro.",
  },
];

/* ------------------------------------------------------------------
   Documentos — catálogo institucional de PDFs/contratos
   ------------------------------------------------------------------ */

export type DocCategory = "brand" | "producto" | "legal" | "operacion";

export interface InstitutionalDoc {
  id: string;
  title: string;
  category: DocCategory;
  version: string;
  updatedAt: string; // ISO
  sizeKb: number;
  description: string;
}

export const institutionalDocs: InstitutionalDoc[] = [
  {
    id: "DOC-01",
    title: "Noventor · Identidad institucional",
    category: "brand",
    version: "v2.1",
    updatedAt: "2026-03-10",
    sizeKb: 4280,
    description: "Documento rector del brand kit: paleta, tipografías, usos y restricciones.",
  },
  {
    id: "DOC-02",
    title: "Noventor · Manual base de marca",
    category: "brand",
    version: "v1.8",
    updatedAt: "2026-03-10",
    sizeKb: 3120,
    description: "Guía operativa para aplicación del sistema visual en materiales internos y externos.",
  },
  {
    id: "DOC-03",
    title: "Aulentra · Identidad institucional",
    category: "brand",
    version: "v2.0",
    updatedAt: "2026-03-12",
    sizeKb: 3980,
    description: "Brand kit específico de Aulentra: indigo→cyan, tipografías, usos del isotipo.",
  },
  {
    id: "DOC-04",
    title: "Aulentra · Manual base de marca",
    category: "brand",
    version: "v1.5",
    updatedAt: "2026-03-12",
    sizeKb: 2870,
    description: "Aplicación práctica del sistema visual Aulentra.",
  },
  {
    id: "DOC-05",
    title: "Noventor · Funcionamiento web general",
    category: "producto",
    version: "v1.0",
    updatedAt: "2026-04-23",
    sizeKb: 580,
    description: "Documento ejecutivo completo del funcionamiento de la web pública + panel /admin.",
  },
  {
    id: "DOC-06",
    title: "Aulentra · Funcionamiento Mi Espacio",
    category: "producto",
    version: "v1.0",
    updatedAt: "2026-04-22",
    sizeKb: 420,
    description: "Documento técnico del post-login Aulentra (actualmente suspendido bajo feature flag).",
  },
  {
    id: "DOC-07",
    title: "Contrato marco · Colegio San José",
    category: "legal",
    version: "firmado",
    updatedAt: "2026-02-05",
    sizeKb: 180,
    description: "Acuerdo de servicio por 12 meses · suscripción Aulentra.",
  },
  {
    id: "DOC-08",
    title: "Contrato marco · Instituto Norandino",
    category: "legal",
    version: "firmado",
    updatedAt: "2026-01-28",
    sizeKb: 174,
    description: "Acuerdo de servicio por 12 meses · suscripción Aulentra.",
  },
  {
    id: "DOC-09",
    title: "MOU borrador · Grupo Educa LAT",
    category: "legal",
    version: "borrador v3",
    updatedAt: "2026-04-20",
    sizeKb: 95,
    description: "Memorandum of Understanding en revisión — alianza estratégica regional.",
  },
  {
    id: "DOC-10",
    title: "Perfiles de prueba",
    category: "operacion",
    version: "v1.3",
    updatedAt: "2026-04-21",
    sizeKb: 360,
    description: "9 perfiles fuente de verdad usados para testing: 3 Noventor + 3 Aulentra institución + 3 Aulentra formador.",
  },
];

/* ------------------------------------------------------------------
   Configuración — perfil founders, notificaciones, flags públicos
   ------------------------------------------------------------------ */

export interface FeatureFlagStatus {
  key: string;
  label: string;
  enabled: boolean;
  scope: "publico" | "admin" | "aulentra";
  description: string;
}

export const featureFlagsStatus: FeatureFlagStatus[] = [
  {
    key: "ADMIN_BACKEND_ENABLED",
    label: "Backend real del panel admin",
    enabled: false,
    scope: "admin",
    description: "Cuando se active, sustituye el mock localStorage por Supabase / Auth.js.",
  },
  {
    key: "MI_ESPACIO_ENABLED",
    label: "Mi Espacio de Aulentra",
    enabled: false,
    scope: "aulentra",
    description: "Suspendido durante el pivote hacia auth 2 pasos + multi-tenancy por subdominio.",
  },
  {
    key: "CONTACTO_BACKEND_ENABLED",
    label: "Formulario de contacto conectado",
    enabled: false,
    scope: "publico",
    description: "Pendiente de cablear con servicio transaccional (Resend / Formspree).",
  },
  {
    key: "HERRAMIENTAS_PROXIMAS_VISIBLES",
    label: "Mostrar placeholders de herramientas futuras",
    enabled: true,
    scope: "publico",
    description: "Controla si los 2 placeholders de sectores en investigación aparecen en el sitio.",
  },
];

export interface NotificationChannel {
  label: string;
  address: string;
  events: string[];
  active: boolean;
}

export const notificationChannels: NotificationChannel[] = [
  {
    label: "Email principal · Miguel",
    address: "miguel@noventor.com",
    events: ["Leads nuevos", "Facturas vencidas", "Alertas de uptime"],
    active: true,
  },
  {
    label: "Email principal · Samuel",
    address: "samuel@noventor.com",
    events: ["Leads nuevos", "Incidencias técnicas", "Despliegues de producción"],
    active: true,
  },
  {
    label: "Email de alianzas",
    address: "alianzas@noventor.com",
    events: ["Leads de partnership", "Conversaciones de inversión"],
    active: true,
  },
];
