import { redirect } from "next/navigation";

/**
 * /admin — punto de entrada. El middleware ya bloqueó el acceso sin sesión,
 * así que si se llega hasta aquí hay sesión válida → directo al dashboard.
 */
export default function AdminIndexPage() {
  redirect("/admin/dashboard");
}
