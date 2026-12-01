import { lineMargin } from "@/lib/order-costs";
import type { SizeGuide } from "@/lib/order-size";
import type { CloseOrder, ProductResult } from "@/lib/order-close-types";
import { CLOSE_CONFIRMED } from "@/lib/order-close-products-helpers";
import { addSizeBucket } from "@/lib/order-close-products-accumulate-size";
import { applyRealizedTotals, applyReturnedTotals } from "@/lib/order-close-products-accumulate-apply-parts";

export function applyProductLineTotals(current: ProductResult, order: CloseOrder, line: CloseOrder["lines"][number], source: ProductResult["sources"][number], guides: SizeGuide[]) {
  const returned = order.status === "devuelto";
  const confirmed = CLOSE_CONFIRMED.includes(order.status);
  const realized = order.status === "entregado" && order.collected;
  const amount = line.unitPrice * line.quantity;
  const margin = lineMargin(line);

  if (margin === null) source.missingCost = true;
  if (confirmed) {
    current.confirmedUnits += line.quantity; current.confirmedAmount += amount;
    if (margin === null) current.estimatedMissingUnits += line.quantity; else current.estimatedMargin += margin;
  }
  if (realized) applyRealizedTotals(current, order, line, margin);
  if (returned) applyReturnedTotals(current, order, line, amount);
  addSizeBucket(current, line, guides, confirmed, returned);
}
