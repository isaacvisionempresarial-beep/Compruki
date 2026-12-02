import type { StoredSkuLine } from "@/lib/order-drift-types";
import type { StoredOrderInput } from "@/lib/order-drift-price-stored-types";
import { storedSkuLine } from "@/lib/order-drift-price-stored-line";

export function storedSkuLines(orders: StoredOrderInput[], sku: string): StoredSkuLine[] {
  const needle = sku.trim().toUpperCase();
  if (!needle) return [];
  return orders.flatMap((order) => order.lines.filter((line) => line.sku === needle).map((line) => storedSkuLine(order, line)));
}
