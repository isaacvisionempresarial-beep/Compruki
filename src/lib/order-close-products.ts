import type { SizeGuide } from "@/lib/order-size";
import type { CloseOrder } from "@/lib/order-close-types";
import { CLOSE_CONFIRMED } from "@/lib/order-close-products-helpers";
import { accumulateProductResult, emptyProductResult } from "@/lib/order-close-products-accumulate";
import { sortProductResults } from "@/lib/order-close-products-sort";

export function resultsByProduct(orders: CloseOrder[], guides: SizeGuide[] = []) {
  const rows = new Map<string, ReturnType<typeof emptyProductResult>>();

  for (const order of orders) {
    if (order.status !== "devuelto" && !CLOSE_CONFIRMED.includes(order.status)) continue;

    for (const line of order.lines) {
      const current = rows.get(line.sku) ?? emptyProductResult(line);
      accumulateProductResult(current, order, line, guides);
      rows.set(line.sku, current);
    }
  }

  return sortProductResults([...rows.values()]);
}
