import { storedSkuLines } from "@/lib/store-order";
import { readOrders } from "@/server/order-store-io";

export { allocateOrderId } from "@/server/order-store-io";
export { appendOrderHistory } from "@/server/order-store-read-history";
export { getOrder, findOrderForCustomer } from "@/server/order-store-read-lookup";
export { countOrdersByStatus } from "@/server/order-store-read-counts";

export async function listOrders() { return (await readOrders()).sort((a, b) => b.createdAt.localeCompare(a.createdAt)); }

export async function countOrdersForSku(sku: string) {
  const needle = sku.trim().toUpperCase();
  return needle ? (await readOrders()).filter((order) => order.lines.some((line) => line.sku === needle)).length : 0;
}

export async function storedLinesForSku(sku: string) { return storedSkuLines(await readOrders(), sku); }

export async function skusWithOrders() {
  return new Set<string>((await readOrders()).flatMap((order) => order.lines.map((line) => line.sku)));
}
