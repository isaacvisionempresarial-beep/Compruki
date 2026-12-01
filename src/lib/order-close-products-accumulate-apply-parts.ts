import { orderRealizedMargin, recordedReturnFreight } from "@/lib/order-costs";
import type { CloseOrder, ProductResult } from "@/lib/order-close-types";

type CloseLine = CloseOrder["lines"][number];

export function applyRealizedTotals(current: ProductResult, order: CloseOrder, line: CloseLine, margin: number | null) {
  const realizedMargin = orderRealizedMargin(order);
  current.realizedUnits += line.quantity;
  if (realizedMargin === null) current.realizedMissingUnits += line.quantity;
  else if (order.lines.length === 1) current.realizedMargin += realizedMargin;
  else if (margin !== null) current.realizedMargin += margin;
}

export function applyReturnedTotals(current: ProductResult, order: CloseOrder, line: CloseLine, amount: number) {
  current.returnedUnits += line.quantity; current.returnedAmount += amount;
  if (order.lines.length === 1) current.returnFreight += recordedReturnFreight(order);
}
