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

export async function getAgentCenterView(): Promise<AgentCenterView> {
  const configs = await loadAgentConfigs();
  const configById = new Map(configs.map((row) => [row.agentId, row]));

  const [status, products, orders, recentRuns, monthSpend, pendingApprovals, productQuestionsReady, followupsReady] =
    await Promise.all([
      getAgentGatewayStatus(),
      listProducts(),
      listOrders(),
      loadRecentRuns(),
      loadMonthSpend(),
      listPendingApprovals(),
      probeProductQuestionsTable(),
      probeFollowupsTable(),
    ]);

  return {
    status,
    roles: AGENT_ROLES.map((role) => ({
      ...role,
      config: configById.get(role.id) ?? null,
    })),
    storeSummary: {
      publishedProducts: products.filter((product) => product.published).length,
      availableProducts: products.filter((product) => product.published && product.available).length,
      openOrders: orders.filter((order) => !["entregado", "cancelado", "devuelto"].includes(order.status)).length,
      pendingConfirmation: orders.filter((order) => order.status === "pendiente_confirmacion").length,
    },
    monthSpend,
    pendingApprovals,
    productQuestionsReady,
    followupsReady,
    recentRuns,
  };
}
