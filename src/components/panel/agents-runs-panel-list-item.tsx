import { formatCop } from "@/lib/format";
import type { AgentCenterView } from "@/server/agent-gateway";

export function AgentsRunsPanelListItem({ run }: { run: AgentCenterView["recentRuns"][number] }) {
  return (
    <li className="rounded-[14px] border border-line bg-card px-4 py-2.5 text-sm">
      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
        <span className="font-semibold">{run.agentId}</span>
        <span className="text-muted">· {run.status}</span>
        <span className="text-muted">· {run.costEstimateCop > 0 ? `costo est. ${formatCop(run.costEstimateCop)}` : "sin costo est."}</span>
        {run.actorName ? <span className="text-muted">· {run.actorName}</span> : null}
        {run.createdAt ? <time className="text-xs text-muted" dateTime={run.createdAt}>{new Date(run.createdAt).toLocaleString("es-CO", { dateStyle: "short", timeStyle: "short" })}</time> : null}
      </div>
      <p className="mt-0.5 text-muted">{run.summary || "Sin resumen."}</p>
    </li>
  );
}
