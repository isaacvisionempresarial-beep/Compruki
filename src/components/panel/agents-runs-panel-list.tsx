import { AgentsRunsPanelListItem } from "@/components/panel/agents-runs-panel-list-item";
import type { AgentCenterView } from "@/server/agent-gateway";

export function AgentsRunsPanelList({ recentRuns }: { recentRuns: AgentCenterView["recentRuns"] }) {
  if (recentRuns.length === 0) {
    return (
      <div className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-4 py-3">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
        <p className="mt-0.5 text-sm text-muted">Todavía no hay corridas. Usa Enrutar, Buscar, Generar borradores o Calcular para dejar el primer registro. Si OpenAI responde, la corrida puede mostrar costo estimado.</p>
      </div>
    );
  }
  return (
    <ul className="mt-3 space-y-2">
      {recentRuns.map((run) => <AgentsRunsPanelListItem key={run.id} run={run} />)}
    </ul>
  );
}
