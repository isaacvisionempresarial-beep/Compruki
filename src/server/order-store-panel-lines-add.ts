import { readOrders, writeOrders } from "@/server/order-store-io";
import { addOrderLineGuard } from "@/server/order-store-panel-lines-add-guard";
import { resolveAddedProduct } from "@/server/order-store-panel-lines-add-product";
import { buildAddedOrderLine } from "@/server/order-store-panel-lines-add-build";
export async function addOrderLine(id: string, input: { sku: string; variant: string; quantity: number }, actorName: string) {
  const orders = await readOrders(), current = orders.find((order) => order.id === id);
  if (!current) return { error: "No encontré ese pedido.", order: null };
  const guard = addOrderLineGuard(current, input.quantity); if (guard) return { error: guard, order: null };
  const checked = await resolveAddedProduct(current, input);
  if (checked.product === null) return { error: checked.error, order: null };
  const order = buildAddedOrderLine(current, checked.product, input, actorName);
  await writeOrders(orders.map((item) => (item.id === id ? order : item))); return { error: null, order };
}
