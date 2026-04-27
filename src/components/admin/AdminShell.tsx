"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { loadAdminSession, clearAdminSession, type AdminSession } from "@/lib/admin-auth";
import { AdminSidebar } from "./AdminSidebar";
import { AdminHeader } from "./AdminHeader";

interface AdminShellProps {
  title?: string;
  children: React.ReactNode;
}

/**
 * AdminShell — wrapper de todas las páginas protegidas del /admin.
 *
 * - Verifica sesión mock en localStorage; si no hay, redirige a /admin/login.
 * - Renderiza sidebar + header + área de contenido.
 * - Evita flash de contenido pre-hidratación con un loader.
 */
export function AdminShell({ title, children }: AdminShellProps) {
  const router = useRouter();
  const [session, setSession] = useState<AdminSession | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const s = loadAdminSession();
    if (!s) {
      router.replace("/admin/login");
      return;
    }
    setSession(s);
    setHydrated(true);
  }, [router]);

  const handleLogout = () => {
    clearAdminSession();
    router.replace("/admin/login");
  };

  if (!hydrated || !session) {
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
      <div className="flex-1 min-w-0 flex flex-col">
        <AdminHeader profile={session.profile} onLogout={handleLogout} title={title} />
        <main className="flex-1 px-6 lg:px-10 py-8 lg:py-10">
          {children}
        </main>
      </div>
    </div>
  );
}
