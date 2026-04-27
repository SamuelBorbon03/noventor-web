"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { type NoventorSession, loadSession, clearSession } from "@/lib/noventor-auth";
import { PortalTopBar } from "@/components/portal/PortalTopBar";
import { PortalSidebar } from "@/components/portal/PortalSidebar";

/**
 * Layout del Portal Empresarial.
 * - Verifica que exista sesión mock; si no, redirige a / y no renderiza nada.
 * - Provee topbar + sidebar de navegación entre bloques (1-6).
 * - Oculta el Header/Footer público via pathname check en esos componentes.
 */
export default function PortalLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [session, setSession] = useState<NoventorSession | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const s = loadSession();
    if (!s) {
      router.replace("/");
      return;
    }
    setSession(s);
    setHydrated(true);
  }, [router]);

  const handleLogout = () => {
    clearSession();
    router.replace("/");
  };

  if (!hydrated || !session) {
    return (
      <div className="min-h-screen bg-obsidian flex items-center justify-center">
        <div className="flex items-center gap-3 text-ivory/50 text-small">
          <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="3" strokeOpacity="0.25" />
            <path d="M21 12a9 9 0 00-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          </svg>
          Cargando portal…
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-obsidian">
      <PortalTopBar session={session} onLogout={handleLogout} />
      <div className="flex">
        <PortalSidebar roles={session.user.roles} />
        <main className="flex-1 min-w-0 px-5 md:px-10 py-8 md:py-10">
          {children}
        </main>
      </div>
    </div>
  );
}
