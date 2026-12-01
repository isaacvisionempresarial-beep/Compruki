"use client";

import Link from "next/link";
import { syncSectionHref } from "@/lib/store-order";

export function DashboardHeaderNavLinksMore({
  agentPendingCount,
  syncWorkCount,
}: {
  agentPendingCount: number;
  syncWorkCount: number;
}) {
  return (
    <>
      {agentPendingCount > 0 ? (
        <Link
          href="/panel/agentes#pendientes-humanos"
          className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold whitespace-nowrap text-ink hover:bg-subtle"
        >
          Agentes
          <span className="ml-2 rounded-[8px] bg-coral/15 px-1.5 py-0.5 text-xs font-bold text-coral tabular-nums">{agentPendingCount}</span>
        </Link>
      ) : null}
      {syncWorkCount > 0 ? (
        <Link
          href={syncSectionHref("sync-crear")}
          className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold whitespace-nowrap text-ink hover:bg-subtle"
        >
          Sync
          <span className="ml-2 rounded-[8px] bg-accent-tint px-1.5 py-0.5 text-xs font-bold text-accent-strong tabular-nums">{syncWorkCount}</span>
        </Link>
      ) : null}
    </>
  );
}
