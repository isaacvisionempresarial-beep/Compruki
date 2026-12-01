import { bogotaNow } from "@/lib/catalog";
import { listPendingApprovals } from "@/server/agent-central";
import { getAgentHomeBrief } from "@/server/agent-gateway";
import { listOrders } from "@/server/order-store";
import { listCostGuides, listPriceGuides, listSizeGuides } from "@/server/catalog-store";
import { getOpsSnapshot } from "@/server/ops-snapshot";
import { buildPanelPendingSummary } from "@/app/panel/page-pending";

/** Datos del resumen del panel, con los nombres de props de `Dashboard`. */
export async function loadPanelPageData(access: { actorName: string; tenantId: string; user: { id: string } }) {
  const [storeOrders, sizeGuides, priceGuides, costGuides, pendingApprovals, agentHome, ops] = await Promise.all([
    listOrders(), listSizeGuides(), listPriceGuides(), listCostGuides(), listPendingApprovals(), getAgentHomeBrief(),
    getOpsSnapshot(access.tenantId, access.user.id),
  ]);
  const pendingSummary = buildPanelPendingSummary(pendingApprovals);

  return {
    storeOrders,
    sizeGuides,
    priceGuides,
    costGuides,
    today: bogotaNow().slice(0, 10),
    greetingName: access.actorName.split(/\s+/)[0] || access.actorName,
    agentPendingCount: pendingSummary.total,
    agentPendingSummary: pendingSummary,
    agentHome,
    ops,
  };
}
