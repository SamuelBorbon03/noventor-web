import { neon } from "@neondatabase/serverless";

/**
 * Cliente SQL de Neon (Postgres), inicializado de forma PEREZOSA.
 *
 * No se crea a nivel de módulo a propósito: así `next build` puede compilar sin
 * DATABASE_URL (el cliente solo se crea en runtime, dentro de route handlers y
 * server components, que sí tienen la variable). Se usa SOLO en el servidor;
 * nunca se importa en componentes cliente.
 */
let _client: ReturnType<typeof neon> | undefined;

export function getDb() {
  if (!_client) {
    const url = process.env.DATABASE_URL;
    if (!url) {
      throw new Error("DATABASE_URL no está definida en el entorno.");
    }
    _client = neon(url);
  }
  return _client;
}

/** Un mensaje recibido desde el formulario público de /contacto. */
export interface Lead {
  id: number;
  name: string;
  email: string;
  organization: string | null;
  motivo: string | null;
  message: string;
  status: string;
  received_at: string;
}

/**
 * Lee todos los mensajes, más reciente primero. Se llama desde un server
 * component (la Bandeja del panel), así los datos solo viajan al navegador
 * después de pasar el guardia de /admin — nunca quedan en archivos públicos.
 */
export async function getLeads(): Promise<Lead[]> {
  const sql = getDb();
  const rows = (await sql`
    SELECT id, name, email, organization, motivo, message, status, received_at
    FROM leads
    ORDER BY received_at DESC
  `) as Record<string, unknown>[];

  return rows.map((r) => ({
    id: Number(r.id),
    name: String(r.name),
    email: String(r.email),
    organization: (r.organization as string | null) ?? null,
    motivo: (r.motivo as string | null) ?? null,
    message: String(r.message),
    status: String(r.status),
    received_at: new Date(r.received_at as string).toISOString(),
  }));
}

/* ------------------------------------------------------------------
   Ingresos propios de Noventor (suscripciones que pagan las instituciones).
   Se registran manualmente desde el panel. Sección A de Finanzas.
   ------------------------------------------------------------------ */

export interface Ingreso {
  id: number;
  cliente: string;
  concepto: string;
  monto: number; // COP, pesos enteros
  fecha: string; // YYYY-MM-DD
  estado: string; // pendiente | pagada
  fecha_pago: string | null; // YYYY-MM-DD o null
  created_at: string;
}

export async function getIngresos(): Promise<Ingreso[]> {
  const sql = getDb();
  const rows = (await sql`
    SELECT id, cliente, concepto, monto,
           to_char(fecha, 'YYYY-MM-DD')      AS fecha,
           estado,
           to_char(fecha_pago, 'YYYY-MM-DD') AS fecha_pago,
           created_at
    FROM ingresos
    ORDER BY fecha DESC, id DESC
  `) as Record<string, unknown>[];

  return rows.map((r) => ({
    id: Number(r.id),
    cliente: String(r.cliente),
    concepto: String(r.concepto),
    monto: Number(r.monto),
    fecha: String(r.fecha),
    estado: String(r.estado),
    fecha_pago: r.fecha_pago ? String(r.fecha_pago) : null,
    created_at: new Date(r.created_at as string).toISOString(),
  }));
}

export async function createIngreso(data: {
  cliente: string;
  concepto: string;
  monto: number;
  fecha: string;
  estado: "pendiente" | "pagada";
}): Promise<void> {
  const sql = getDb();
  const fechaPago = data.estado === "pagada" ? data.fecha : null;
  await sql`
    INSERT INTO ingresos (cliente, concepto, monto, fecha, estado, fecha_pago)
    VALUES (${data.cliente}, ${data.concepto}, ${data.monto}, ${data.fecha}, ${data.estado}, ${fechaPago})
  `;
}

/** Marca un ingreso como pagado hoy. */
export async function setIngresoPagado(id: number): Promise<void> {
  const sql = getDb();
  await sql`UPDATE ingresos SET estado = 'pagada', fecha_pago = CURRENT_DATE WHERE id = ${id}`;
}
