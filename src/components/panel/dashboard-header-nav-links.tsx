"use client";

import Link from "next/link";
import { DashboardHeaderNavLinksMore } from "@/components/panel/dashboard-header-nav-links-more";
import { DashboardHeaderNavLinksCrm } from "@/components/panel/dashboard-header-nav-links-crm";
import type { DashboardHeaderNavLinksProps } from "@/components/panel/dashboard-header-nav-links-props";

export function DashboardHeaderNavLinks({
  canOpenInbox,
  ops,
  agentPendingSummary,
  agentPendingCount,
  syncWorkCount,
}: DashboardHeaderNavLinksProps) {
  return (
    <>
      {canOpenInbox ? (
        <Link
          href="/panel/inbox"
          className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold whitespace-nowrap text-ink hover:bg-subtle"
        >
          Inbox
          {ops && ops.unread > 0 ? (
            <span className="ml-2 rounded-[8px] bg-coral/15 px-1.5 py-0.5 text-xs font-bold text-coral tabular-nums">
              {ops.unread}
            </span>
          ) : null}
        </Link>
      ) : null}
      <DashboardHeaderNavLinksCrm ops={ops} agentPendingSummary={agentPendingSummary} />
      <Link
        href="/panel/catalogo"
        className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold whitespace-nowrap text-ink hover:bg-subtle"
      >
        Catálogo
      </Link>
      <DashboardHeaderNavLinksMore agentPendingCount={agentPendingCount} syncWorkCount={syncWorkCount} />
    </>
  );
}