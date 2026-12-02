import { AGENT_ROLES } from "@/lib/agents/roles";
import type { AgentCenterView } from "@/server/agent-gateway-types";
import { loadAgentConfigs } from "@/server/agent-gateway-view-configs";
import { loadAgentCenterData } from "@/server/agent-gateway-view-load";
import { summarizeStore } from "@/server/agent-gateway-view-summary";
export async function getAgentCenterView(): Promise<AgentCenterView> {
  const configById = new Map((await loadAgentConfigs()).map((row) => [row.agentId, row]));
  const { products, orders, ...rest } = await loadAgentCenterData();
  const roles = AGENT_ROLES.map((role) => ({ ...role, config: configById.get(role.id) ?? null }));
  return { ...rest, roles, storeSummary: summarizeStore(products, orders) };
}
