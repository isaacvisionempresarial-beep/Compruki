import { resultsByProduct, type CloseOrder, type OrderSpan } from "@/lib/order-close";
import type { CostGuide } from "@/lib/order-costs";
import type { PriceGuide } from "@/lib/order-drift";
import type { SizeGuide } from "@/lib/order-size";
import { appendCloseProductRows } from "@/lib/order-sheets-close-products-rows";

export { appendClosePeriodShift } from "@/lib/order-sheets-close-products-shift";

export function appendCloseProductSection<T extends CloseOrder>(
  lines: string[], orders: T[], span: OrderSpan, guides: SizeGuide[], priceGuides: PriceGuide[], costGuides: CostGuide[], rest: T[],
) {
  const products = resultsByProduct(orders, guides);
  lines.push("", "Por producto");
  if (products.length === 0) {
    lines.push(span === "todo" ? "No hay pedidos confirmados ni devueltos." : "En este período no hay pedidos confirmados ni devueltos.");
  } else {
    appendCloseProductRows(lines, products, orders, span, priceGuides, costGuides, rest);
  }
}
