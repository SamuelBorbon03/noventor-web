"use client";

import { createContext, useContext } from "react";
import type { AdminProfile } from "@/lib/admin-auth";

/**
 * Provee el perfil del fundador autenticado (resuelto en el servidor por
 * admin/layout.tsx) a los componentes cliente del panel. Reemplaza la antigua
 * lectura de sesión desde localStorage, que ya no existe.
 */
const AdminProfileContext = createContext<AdminProfile | null>(null);

export function AdminSessionProvider({
  profile,
  children,
}: {
  profile: AdminProfile | null;
  children: React.ReactNode;
}) {
  return (
    <AdminProfileContext.Provider value={profile}>
      {children}
    </AdminProfileContext.Provider>
  );
}

export function useAdminProfile(): AdminProfile | null {
  return useContext(AdminProfileContext);
}
