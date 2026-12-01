import { lineMargin, orderRealizedMargin, recordedReturnFreight } from "@/lib/order-costs";
import type { SizeGuide } from "@/lib/order-size";
import type { CloseOrder, ProductResult } from "@/lib/order-close-types";
import { CLOSE_CONFIRMED, sizeBucketLabel } from "@/lib/order-close-products-helpers";

export function applyProductLineTotals(
  current: ProductResult,
  order: CloseOrder,
  line: CloseOrder["lines"][number],
  source: ProductResult["sources"][number],
  guides: SizeGuide[],
) {
  const returned = order.status === "devuelto";
  const confirmed = CLOSE_CONFIRMED.includes(order.status);
  const realized = order.status === "entregado" && order.collected;
  const amount = line.unitPrice * line.quantity;
  const margin = lineMargin(line);
  const realizedMargin = realized ? orderRealizedMargin(order) : null;

  if (margin === null) source.missingCost = true;
  if (confirmed) {
    current.confirmedUnits += line.quantity;
    current.confirmedAmount += amount;
    if (margin === null) current.estimatedMissingUnits += line.quantity;
    else current.estimatedMargin += margin;
  }
  if (realized) {
    current.realizedUnits += line.quantity;
    if (realizedMargin === null) current.realizedMissingUnits += line.quantity;
    else if (order.lines.length === 1) current.realizedMargin += realizedMargin;
    else if (margin !== null) current.realizedMargin += margin;
  }
  if (returned) {
    current.returnedUnits += line.quantity;
    current.returnedAmount += amount;
    if (order.lines.length === 1) current.returnFreight += recordedReturnFreight(order);
  }
  const guide = guides.find((item) => item.sku === line.sku);
  const label = sizeBucketLabel(line, guide);
  if (label && (confirmed || returned)) {
    const bucket = current.sizes.find((item) => item.label === label) ?? { label, confirmedUnits: 0, returnedUnits: 0 };
    if (!current.sizes.includes(bucket)) current.sizes.push(bucket);
    if (confirmed) bucket.confirmedUnits += line.quantity;
    if (returned) bucket.returnedUnits += line.quantity;
  }
}
