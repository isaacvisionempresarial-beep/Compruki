import { bogotaNow } from "@/lib/catalog";
import { listCostGuides, listPriceGuides, listSizeGuides } from "@/server/catalog-store";
import { listOrders } from "@/server/order-store";
import { hasPermission, requirePanelAccess } from "@/server/panel-auth";
export async function loadOrdersPageProps() {
  const [orders, sizeGuides, priceGuides, costGuides, access] = await Promise.all([
    listOrders(), listSizeGuides(), listPriceGuides(), listCostGuides(), requirePanelAccess(),
  ]);
  return { orders, sizeGuides, priceGuides, costGuides, canManageOrderMoney: hasPermission(access, "orders_money"), today: bogotaNow().slice(0, 10) };
}
