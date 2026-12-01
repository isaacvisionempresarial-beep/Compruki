import { bogotaNow } from "@/lib/catalog";
import {
  adoptCatalogCosts,
  catalogCostSummary,
  type StoreOrder,
} from "@/lib/store-order";
import { listProducts } from "@/server/catalog-store";
import { newHistoryEventId, readOrders, writeOrders } from "@/server/order-store-io";

export { applySkuCatalogCosts } from "@/server/order-store-panel-costs-catalog-sku";

export async function applyCatalogCosts(id: string, actorName: string) {
  const orders = await readOrders();
  const current = orders.find((order) => order.id === id);
  if (!current) return { error: "No encontré ese pedido.", order: null, saved: false };

  const products = await listProducts();
  const adopted = adoptCatalogCosts(
    current,
    products.map((product) => ({
      sku: product.sku,
      cost: product.cost,
      shipping: product.shipping,
      commissions: product.commissions,
    })),
  );
  if (adopted.error) return { error: adopted.error, order: null, saved: false };
  if (adopted.mode === "igual") return { error: null, order: current, saved: false };

  const order: StoreOrder = {
    ...current,
    lines: adopted.lines,
    total: current.total,
    history: [
      {
        id: newHistoryEventId(),
        at: bogotaNow(),
        actorName,
        summary: catalogCostSummary(adopted.mode, current, adopted.lines),
      },
      ...current.history,
    ],
  };
  await writeOrders(orders.map((item) => (item.id === id ? order : item)));
  return { error: null, order, saved: true };
}
