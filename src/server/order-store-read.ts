import { storedSkuLines } from "@/lib/store-order";
import { countOrdersByStatusColumn } from "@/server/pg-persistence";
import { readOrders } from "@/server/order-store-io";

export { allocateOrderId } from "@/server/order-store-io";
export { appendOrderHistory } from "@/server/order-store-read-history";
export { getOrder, findOrderForCustomer } from "@/server/order-store-read-lookup";

export async function listOrders() { return (await readOrders()).sort((a, b) => b.createdAt.localeCompare(a.createdAt)); }

/** Conteos por estado vía columnas 028; si falta migración, cuenta en memoria. */
export async function countOrdersByStatus() {
  const fromColumns = await countOrdersByStatusColumn();
  if (fromColumns) return fromColumns;
  const map = new Map<string, number>();
  for (const order of await readOrders()) map.set(order.status, (map.get(order.status) ?? 0) + 1);
  return [...map.entries()].map(([status, count]) => ({ status, count })).sort((a, b) => a.status.localeCompare(b.status, "es"));
}

export async function countOrdersForSku(sku: string) {
  const needle = sku.trim().toUpperCase();
  return needle ? (await readOrders()).filter((order) => order.lines.some((line) => line.sku === needle)).length : 0;
}

export async function storedLinesForSku(sku: string) { return storedSkuLines(await readOrders(), sku); }

export async function skusWithOrders() {
  return new Set<string>((await readOrders()).flatMap((order) => order.lines.map((line) => line.sku)));
}
