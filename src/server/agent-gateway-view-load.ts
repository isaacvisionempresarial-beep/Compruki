import { listPendingApprovals } from "@/server/agent-central";
import { listProducts } from "@/server/catalog-store";
import { listOrders } from "@/server/order-store";
import { probeFollowupsTable } from "@/server/followups";
import { probeProductQuestionsTable } from "@/server/product-questions";
import { getAgentGatewayStatus } from "@/server/agent-gateway-status";
import { loadMonthSpend, loadRecentRuns } from "@/server/agent-gateway-spend";
export async function loadAgentCenterData() {
  const [status, products, orders, recentRuns, monthSpend, pendingApprovals, productQuestionsReady, followupsReady] = await Promise.all([
    getAgentGatewayStatus(), listProducts(), listOrders(), loadRecentRuns(), loadMonthSpend(), listPendingApprovals(), probeProductQuestionsTable(), probeFollowupsTable(),
  ]);
  return { status, products, orders, recentRuns, monthSpend, pendingApprovals, productQuestionsReady, followupsReady };
}
