import { lineMargin, orderRealizedMargin, recordedReturnFreight } from "@/lib/order-costs";
import type { SizeGuide } from "@/lib/order-size";
import type { CloseOrder, ProductResult } from "@/lib/order-close-types";
import { CLOSE_CONFIRMED, sizeBucketLabel } from "@/lib/order-close-products-helpers";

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

export function emptyProductResult(line: CloseOrder["lines"][number]): ProductResult {
  return {
    sku: line.sku,
    title: line.title,
    confirmedUnits: 0,
    confirmedAmount: 0,
    estimatedMargin: 0,
    estimatedMissingUnits: 0,
    realizedUnits: 0,
    realizedMargin: 0,
    realizedMissingUnits: 0,
    returnedUnits: 0,
    returnedAmount: 0,
    returnFreight: 0,
    sizes: [],
    sources: [],
  };
}
