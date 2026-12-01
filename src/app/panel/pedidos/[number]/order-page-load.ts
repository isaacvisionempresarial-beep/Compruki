import { evaluateAgentPolicy } from "@/server/agent-policy";
import { listCostGuides, listOrderableProducts, listPriceGuides, listSizeGuides } from "@/server/catalog-store";
import { listOrders } from "@/server/order-store";
import { requirePanelAccess } from "@/server/panel-auth";

export async function loadOrderPageData() {
  const [orders, access, products, sizeGuides, costGuides, priceGuides, policy06, policy07, policy09] =
    await Promise.all([
      listOrders(),
      requirePanelAccess(),
      listOrderableProducts(),
      listSizeGuides(),
      listCostGuides(),
      listPriceGuides(),
      evaluateAgentPolicy("AG-06"),
      evaluateAgentPolicy("AG-07"),
      evaluateAgentPolicy("AG-09"),
    ]);
  return { orders, access, products, sizeGuides, costGuides, priceGuides, policy06, policy07, policy09 };
}
