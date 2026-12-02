import { listPendingApprovals } from "@/server/agent-central"; import { getAgentHomeBrief } from "@/server/agent-gateway";
import { listOrders } from "@/server/order-store";
import { listCostGuides, listPriceGuides, listSizeGuides } from "@/server/catalog-store";
import { getOpsSnapshot } from "@/server/ops-snapshot";
export async function loadPanelSources(access: { tenantId: string; user: { id: string } }) {
  const [storeOrders, sizeGuides, priceGuides, costGuides, pendingApprovals, agentHome, ops] = await Promise.all([
    listOrders(), listSizeGuides(), listPriceGuides(), listCostGuides(), listPendingApprovals(), getAgentHomeBrief(), getOpsSnapshot(access.tenantId, access.user.id),
  ]);
  return { storeOrders, sizeGuides, priceGuides, costGuides, pendingApprovals, agentHome, ops }; }
