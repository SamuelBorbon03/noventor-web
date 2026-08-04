import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

/**
 * POST /api/contacto — recibe un mensaje del formulario público y lo guarda en
 * la base de datos. Desde ahí aparece en la Bandeja del panel /admin.
 *
 * Validación básica + límites de tamaño (anti-abuso). No envía correo: eso es
 * la Fase C, cuando existan los buzones @noventor.co.
 */
export async function POST(req: Request) {
  let body: {
    name?: string;
    email?: string;
    organization?: string;
    motivo?: string;
    message?: string;
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim();
  const organization = (body.organization ?? "").trim();
  const motivo = (body.motivo ?? "").trim();
  const message = (body.message ?? "").trim();

  // Validación: obligatorios + tamaños razonables.
  if (
    !name ||
    !email ||
    !message ||
    name.length > 200 ||
    email.length > 200 ||
    organization.length > 200 ||
    motivo.length > 60 ||
    message.length > 5000
  ) {
    return NextResponse.json({ ok: false, error: "Datos inválidos." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ ok: false, error: "Correo inválido." }, { status: 400 });
  }

  try {
    const sql = getDb();
    await sql`
      INSERT INTO leads (name, email, organization, motivo, message)
      VALUES (${name}, ${email}, ${organization || null}, ${motivo || null}, ${message})
    `;
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "No se pudo guardar. Intenta de nuevo." },
      { status: 500 },
    );
  }
}
