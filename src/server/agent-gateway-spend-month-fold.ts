import type { AgentMonthSpend } from "@/server/agent-gateway-types";

export function foldMonthSpend(periodLabel: string, data: Array<{ agent_id: unknown; cost_estimate_cop: unknown }>) {
  const map = new Map<string, AgentMonthSpend>();
  for (const row of data) {
    const agentId = String(row.agent_id);
    const current = map.get(agentId) ?? { agentId, runCount: 0, costEstimateCop: 0 };
    current.runCount += 1;
    current.costEstimateCop += Math.max(0, Number(row.cost_estimate_cop) || 0);
    map.set(agentId, current);
  }
  const byAgent = [...map.values()].sort((a, b) => a.agentId.localeCompare(b.agentId));
  return {
    periodLabel, byAgent,
    totalCostEstimateCop: byAgent.reduce((sum, row) => sum + row.costEstimateCop, 0),
    totalRuns: byAgent.reduce((sum, row) => sum + row.runCount, 0),
  };
}
