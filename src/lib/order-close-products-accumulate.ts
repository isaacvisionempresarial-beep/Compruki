import type { SizeGuide } from "@/lib/order-size";
import type { CloseOrder, ProductResult } from "@/lib/order-close-types";
import { CLOSE_CONFIRMED } from "@/lib/order-close-products-helpers";
import { applyProductLineTotals } from "@/lib/order-close-products-accumulate-apply";

export { emptyProductResult } from "@/lib/order-close-products-empty";

export function accumulateProductResult(
  current: ProductResult,
  order: CloseOrder,
  line: CloseOrder["lines"][number],
  guides: SizeGuide[],
) {
  const returned = order.status === "devuelto";
  const confirmed = CLOSE_CONFIRMED.includes(order.status);
  const realized = order.status === "entregado" && order.collected;
  const source = current.sources.find((item) => item.number === order.number) ?? {
    number: order.number,
    status: order.status,
    confirmed,
    realized,
    returned,
    missingCost: false,
  };
  if (!current.sources.includes(source)) current.sources.push(source);
  applyProductLineTotals(current, order, line, source, guides);
}
