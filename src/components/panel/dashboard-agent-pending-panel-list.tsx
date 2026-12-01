"use client";

import Link from "next/link";
import type { AgentPendingSummary } from "@/components/panel/dashboard-shared";

export function DashboardAgentPendingPanelList({
  preview,
}: {
  preview: AgentPendingSummary["preview"];
}) {
  return (
    <ul className="mt-2 space-y-1">
      {preview.map((item) => (
        <li key={`${item.kind}-${item.id}`} className="truncate text-sm">
          <span className="mr-2 rounded-[8px] border border-line px-1.5 py-0.5 text-[10px] font-bold tracking-[0.08em] text-muted uppercase">
            {item.kind}
          </span>
          <Link href={item.href} className="font-semibold text-accent-strong">
            {item.label}
          </Link>
          <span className="text-muted"> · {item.detail}</span>
        </li>
      ))}
    </ul>
  );
}
