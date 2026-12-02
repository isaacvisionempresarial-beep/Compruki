import { AgentsRunsPanel } from "@/components/panel/agents-runs-panel";
import type { AgentCenterView } from "@/server/agent-gateway";

export function AgentsScreenHistory({ recentRuns }: { recentRuns: AgentCenterView["recentRuns"] }) {
  return (
    <>
      <p className="mt-6 text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Historial</p>
      <AgentsRunsPanel recentRuns={recentRuns} />
    </>
  ); }