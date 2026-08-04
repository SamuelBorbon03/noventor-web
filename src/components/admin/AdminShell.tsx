"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAdminProfile } from "./AdminSessionProvider";
import { AdminSidebar } from "./AdminSidebar";
import { AdminMobileNav } from "./AdminMobileNav";
import { AdminHeader } from "./AdminHeader";

interface AdminShellProps {
  title?: string;
  children: React.ReactNode;
}

/**
 * AdminShell — wrapper de todas las páginas protegidas del /admin.
 *
 * El acceso ya lo garantiza el middleware (sin sesión válida no se llega aquí),
 * y el perfil llega resuelto desde el servidor vía AdminSessionProvider. El
 * logout borra la cookie httpOnly llamando al endpoint del servidor.
 */
export function AdminShell({ title, children }: AdminShellProps) {
  const router = useRouter();
  const profile = useAdminProfile();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.replace("/admin/login");
    router.refresh();
  };

  if (!profile) {
    return (
      <div className="min-h-screen bg-obsidian flex items-center justify-center">
        <div className="flex items-center gap-3 text-ivory/50 text-small">
          <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="3" strokeOpacity="0.25" />
            <path d="M21 12a9 9 0 00-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          </svg>
          Cargando panel…
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-obsidian flex">
      <AdminSidebar />
      <AdminMobileNav open={mobileNavOpen} onClose={() => setMobileNavOpen(false)} />
      <div className="flex-1 min-w-0 flex flex-col">
        <AdminHeader
          profile={profile}
          onLogout={handleLogout}
          title={title}
          onMenuClick={() => setMobileNavOpen(true)}
        />
        <main className="flex-1 px-4 sm:px-6 lg:px-10 py-8 lg:py-10">{children}</main>
      </div>
    </div>
  );
}
