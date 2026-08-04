import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { verifySessionToken, SESSION_COOKIE } from "@/lib/admin-session";
import { findAdminProfile } from "@/lib/admin-auth";
import { createIngreso, getIngresos, setIngresoPagado } from "@/lib/db";

/**
 * /api/admin/ingresos — gestión de los ingresos propios de Noventor.
 * Protegido: solo una sesión de fundador válida puede leer/escribir.
 * (Esta ruta no pasa por el middleware, así que verifica la sesión por su cuenta.)
 */
async function isAdmin(): Promise<boolean> {
  const token = cookies().get(SESSION_COOKIE)?.value;
  const session = token ? await verifySessionToken(token) : null;
  return !!(session && findAdminProfile(session.email));
}

export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ ok: false }, { status: 401 });
  const ingresos = await getIngresos();
  return NextResponse.json({ ok: true, ingresos });
}

export async function POST(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ ok: false }, { status: 401 });

  let body: {
    cliente?: string;
    concepto?: string;
    monto?: number | string;
    fecha?: string;
    estado?: string;
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const cliente = (body.cliente ?? "").trim();
  const concepto = (body.concepto ?? "").trim();
  const monto = Math.round(Number(body.monto));
  const fecha = (body.fecha ?? "").trim();
  const estado = body.estado === "pagada" ? "pagada" : "pendiente";

  if (
    !cliente ||
    !concepto ||
    !fecha ||
    cliente.length > 200 ||
    concepto.length > 300 ||
    !Number.isFinite(monto) ||
    monto <= 0
  ) {
    return NextResponse.json({ ok: false, error: "Datos inválidos." }, { status: 400 });
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) {
    return NextResponse.json({ ok: false, error: "Fecha inválida." }, { status: 400 });
  }

  await createIngreso({ cliente, concepto, monto, fecha, estado });
  return NextResponse.json({ ok: true });
}

export async function PATCH(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ ok: false }, { status: 401 });
  const body = await req.json().catch(() => ({}));
  const id = Number(body.id);
  if (!Number.isInteger(id) || id <= 0) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  await setIngresoPagado(id);
  return NextResponse.json({ ok: true });
}
