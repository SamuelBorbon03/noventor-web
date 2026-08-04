/**
 * admin-seed — estructura de datos del panel /admin de Noventor.
 *
 * IMPORTANTE: aquí NO hay datos de demostración. Todo arranca vacío / en cero.
 * Las pantallas muestran "sin datos aún" hasta que los fundadores registren
 * información real. A medida que se construya el ingreso de cada sección
 * (facturación, alianzas, etc.), estos valores vendrán de la base de datos.
 *
 * Convenciones:
 *  - Moneda: COP ($) con separadores de miles con punto.
 *  - Fechas: ISO 8601 (YYYY-MM-DD).
 */

export const CURRENCY = "$";
export const CURRENCY_LOCALE = "es-CO";

/* ------------------------------------------------------------------
   KPIs principales del Dashboard — arrancan en cero
   ------------------------------------------------------------------ */

export interface DashboardKpi {
  label: string;
  value: string;
  delta?: string;
  trend: "up" | "down" | "flat";
  hint: string;
}

export const dashboardKpis: DashboardKpi[] = [
  { label: "Ingresos mes", value: "$ 0", trend: "flat", hint: "Aún sin ingresos registrados" },
  { label: "Suscripciones activas", value: "0", trend: "flat", hint: "Sin suscripciones registradas" },
  { label: "Nuevos este mes", value: "0", trend: "flat", hint: "Sin altas registradas" },
  { label: "Churn rate", value: "—", trend: "flat", hint: "Sin datos suficientes" },
];

/* ------------------------------------------------------------------
   Ingresos por mes — sin datos aún
   ------------------------------------------------------------------ */

export interface RevenueSeries {
  id: string;
  label: string;
  color: string;
  points: number[];
}

export const revenueMonths12: string[] = [];
export const revenueSeries12m: RevenueSeries[] = [];

/* ------------------------------------------------------------------
   Suscripciones por mes — sin datos aún
   ------------------------------------------------------------------ */

export interface SubscriptionMonth {
  label: string;
  activas: number;
  nuevas: number;
  canceladas: number;
}

export const subscriptions6m: SubscriptionMonth[] = [];

/* ------------------------------------------------------------------
   Herramienta · Aulentra — sin métricas registradas aún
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
    deltaPct: number;
    annualProjection: number;
  };
  technical: {
    uptimePct: number;
    lastIncident: string;
    nextMaintenance: string;
  };
  growth6m: number[];
  health: {
    capacityUtilization: number;
    paymentsOnTime: number;
    openTickets: number;
  };
}

export const aulentraTool: ToolDetail = {
  slug: "aulentra",
  name: "Aulentra",
  status: "activa",
  subscriptions: { active: 0, new: 0, canceled: 0 },
  revenue: { thisMonth: 0, deltaPct: 0, annualProjection: 0 },
  technical: { uptimePct: 0, lastIncident: "—", nextMaintenance: "—" },
  growth6m: [],
  health: { capacityUtilization: 0, paymentsOnTime: 0, openTickets: 0 },
};

/* ------------------------------------------------------------------
   Finanzas — sin datos aún
   ------------------------------------------------------------------ */

export interface Invoice {
  id: string;
  org: string;
  tool: string;
  amount: number;
  dueDate: string;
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
  daysRemaining: number;
}

export const financeSummary = {
  yearIncomeAccumulated: 0,
  yearExpenses: 0,
  netMargin: 0,
  marginPct: 0,
};

export const openInvoices: Invoice[] = [];
export const invoiceHistory: PastInvoice[] = [];
export const upcomingDeadlines: Deadline[] = [];

/* ------------------------------------------------------------------
   Bandeja — los leads reales se leen de la base de datos (no de aquí)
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
  receivedAt: string;
  message: string;
}

export const inboxLeads: Lead[] = [];

/* ------------------------------------------------------------------
   Alianzas & Inversión — sin datos aún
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
  lastInteraction: string;
  notes: string;
}

export const strategicContacts: StrategicContact[] = [];

/* ------------------------------------------------------------------
   Documentos — sin documentos aún
   ------------------------------------------------------------------ */

export type DocCategory = "brand" | "producto" | "legal" | "operacion";

export interface InstitutionalDoc {
  id: string;
  title: string;
  category: DocCategory;
  version: string;
  updatedAt: string;
  sizeKb: number;
  description: string;
}

export const institutionalDocs: InstitutionalDoc[] = [];

/* ------------------------------------------------------------------
   Configuración — flags y canales (sin datos demo)
   ------------------------------------------------------------------ */

export interface FeatureFlagStatus {
  key: string;
  label: string;
  enabled: boolean;
  scope: "publico" | "admin" | "aulentra";
  description: string;
}

export const featureFlagsStatus: FeatureFlagStatus[] = [];

export interface NotificationChannel {
  label: string;
  address: string;
  events: string[];
  active: boolean;
}

export const notificationChannels: NotificationChannel[] = [];
