import type { SizeGuide } from "@/lib/order-size";
import type { CloseOrder } from "@/lib/order-close-types";
import { CLOSE_CONFIRMED } from "@/lib/order-close-products-helpers";
import {
  accumulateProductResult,
  emptyProductResult,
} from "@/lib/order-close-products-accumulate";

export function resultsByProduct(orders: CloseOrder[], guides: SizeGuide[] = []) {
  const rows = new Map<string, ReturnType<typeof emptyProductResult>>();

  for (const order of orders) {
    const returned = order.status === "devuelto";
    const confirmed = CLOSE_CONFIRMED.includes(order.status);
    if (!returned && !confirmed) continue;

    for (const line of order.lines) {
      const current = rows.get(line.sku) ?? emptyProductResult(line);
      accumulateProductResult(current, order, line, guides);
      rows.set(line.sku, current);
    }
  }

  for (const row of rows.values()) {
    row.sizes.sort((left, right) => {
      const leftMissing = left.label.startsWith("Sin ");
      const rightMissing = right.label.startsWith("Sin ");
      if (leftMissing !== rightMissing) return leftMissing ? 1 : -1;
      return left.label.localeCompare(right.label, "es");
    });
    row.sources.sort((left, right) => right.number.localeCompare(left.number, "es"));
  }

  return [...rows.values()].sort((a, b) => a.title.localeCompare(b.title, "es"));
}
