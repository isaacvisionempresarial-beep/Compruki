import { AGENT_ROLES } from "@/lib/agents/roles";
import { listPendingApprovals } from "@/server/agent-central";
import { listProducts } from "@/server/catalog-store";
import { listOrders } from "@/server/order-store";
import { probeFollowupsTable } from "@/server/followups";
import { probeProductQuestionsTable } from "@/server/product-questions";
import type { AgentCenterView } from "@/server/agent-gateway-types";
import { getAgentGatewayStatus } from "@/server/agent-gateway-status";
import { loadMonthSpend, loadRecentRuns } from "@/server/agent-gateway-spend";
import { loadAgentConfigs } from "@/server/agent-gateway-view-configs";
import { summarizeStore } from "@/server/agent-gateway-view-summary";

export async function getAgentCenterView(): Promise<AgentCenterView> {
  const configById = new Map((await loadAgentConfigs()).map((row) => [row.agentId, row]));
  const [status, products, orders, recentRuns, monthSpend, pendingApprovals, productQuestionsReady, followupsReady] = await Promise.all([
    getAgentGatewayStatus(), listProducts(), listOrders(), loadRecentRuns(), loadMonthSpend(), listPendingApprovals(), probeProductQuestionsTable(), probeFollowupsTable(),
  ]);
  const roles = AGENT_ROLES.map((role) => ({ ...role, config: configById.get(role.id) ?? null }));
  return { status, roles, storeSummary: summarizeStore(products, orders), monthSpend, pendingApprovals, productQuestionsReady, followupsReady, recentRuns };
}
