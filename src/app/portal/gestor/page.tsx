"use client";

import { useEffect, useState } from "react";
import { type NoventorSession, loadSession } from "@/lib/noventor-auth";
import { AccountManagerCard } from "@/components/portal/AccountManagerCard";

export default function PortalGestorPage() {
  const [session, setSession] = useState<NoventorSession | null>(null);
  useEffect(() => { setSession(loadSession()); }, []);
  if (!session) return null;

  return (
    <div className="max-w-[1120px] mx-auto">
      <AccountManagerCard session={session} />
    </div>
  );
}
