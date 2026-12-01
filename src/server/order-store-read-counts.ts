import { countOrdersByStatusColumn } from "@/server/pg-persistence";
import { readOrders } from "@/server/order-store-io";

/** Conteos por estado vía columnas 028; si falta migración, cuenta en memoria. */
export async function countOrdersByStatus() {
  const fromColumns = await countOrdersByStatusColumn();
  if (fromColumns) return fromColumns;
  const map = new Map<string, number>();
  for (const order of await readOrders()) map.set(order.status, (map.get(order.status) ?? 0) + 1);
  return [...map.entries()].map(([status, count]) => ({ status, count })).sort((a, b) => a.status.localeCompare(b.status, "es"));
}
