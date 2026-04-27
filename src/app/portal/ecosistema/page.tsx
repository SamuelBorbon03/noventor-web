"use client";

import { useEffect, useState } from "react";
import { type NoventorSession, loadSession } from "@/lib/noventor-auth";
import { EcosystemFeed } from "@/components/portal/EcosystemFeed";

export default function PortalEcosistemaPage() {
  const [session, setSession] = useState<NoventorSession | null>(null);
  useEffect(() => { setSession(loadSession()); }, []);
  if (!session) return null;

  return (
    <div className="max-w-[1120px] mx-auto">
      <EcosystemFeed />
    </div>
  );
}
