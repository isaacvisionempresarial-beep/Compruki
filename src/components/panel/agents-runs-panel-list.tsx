import { formatCop } from "@/lib/format";
import type { AgentCenterView } from "@/server/agent-gateway";

export function AgentsRunsPanelList({ recentRuns }: { recentRuns: AgentCenterView["recentRuns"] }) {
  if (recentRuns.length === 0) {
    return (
      <div className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-4 py-3">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
        <p className="mt-0.5 text-sm text-muted">
          Todavía no hay corridas. Usa Enrutar, Buscar, Generar borradores o Calcular para dejar el primer
          registro. Si OpenAI responde, la corrida puede mostrar costo estimado.
        </p>
      </div>
    );
  }
  return (
    <ul className="mt-3 space-y-2">
      {recentRuns.map((run) => (
        <li key={run.id} className="rounded-[14px] border border-line bg-card px-4 py-2.5 text-sm">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <span className="font-semibold">{run.agentId}</span>
            <span className="text-muted">· {run.status}</span>
            {run.costEstimateCop > 0 ? (
              <span className="text-muted">· costo est. {formatCop(run.costEstimateCop)}</span>
            ) : (
              <span className="text-muted">· sin costo est.</span>
            )}
            {run.actorName ? <span className="text-muted">· {run.actorName}</span> : null}
            {run.createdAt ? (
              <time className="text-xs text-muted" dateTime={run.createdAt}>
                {new Date(run.createdAt).toLocaleString("es-CO", { dateStyle: "short", timeStyle: "short" })}
              </time>
            ) : null}
          </div>
          <p className="mt-0.5 text-muted">{run.summary || "Sin resumen."}</p>
        </li>
      ))}
    </ul>
  );
}
