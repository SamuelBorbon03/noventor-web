"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { loadAdminSession } from "@/lib/admin-auth";

/**
 * /admin — entry point que enruta según estado de sesión.
 * Si hay sesión mock válida → /admin/dashboard. Si no → /admin/login.
 */
export default function AdminIndexPage() {
  const router = useRouter();

  useEffect(() => {
    const session = loadAdminSession();
    router.replace(session ? "/admin/dashboard" : "/admin/login");
  }, [router]);

  return (
    <div className="min-h-screen bg-obsidian flex items-center justify-center">
      <div className="flex items-center gap-3 text-ivory/50 text-small">
        <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="3" strokeOpacity="0.25" />
          <path d="M21 12a9 9 0 00-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </svg>
        Redirigiendo…
      </div>
    </div>
  );
}
