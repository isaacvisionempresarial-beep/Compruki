import Link from "next/link";
import type { AgentPendingSummary } from "@/components/panel/dashboard-shared";
import type { OpsSnapshot } from "@/server/ops-snapshot";

export function DashboardHeaderNavLinksCrm({
  ops,
  agentPendingSummary,
}: {
  ops: OpsSnapshot | null;
  agentPendingSummary: AgentPendingSummary | null;
}) {
  return (
    <Link
      href="/panel/clientes"
      className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold whitespace-nowrap text-ink hover:bg-subtle"
    >
      CRM
      {ops && ops.overdueFollowups > 0 ? (
        <span className="ml-2 rounded-[8px] bg-coral/15 px-1.5 py-0.5 text-xs font-bold text-coral tabular-nums">
          {ops.overdueFollowups}
        </span>
      ) : agentPendingSummary && agentPendingSummary.seguimientos > 0 ? (
        <span className="ml-2 rounded-[8px] bg-accent-tint px-1.5 py-0.5 text-xs font-bold text-accent-strong tabular-nums">
          {agentPendingSummary.seguimientos}
        </span>
      ) : null}
    </Link>
  );
}