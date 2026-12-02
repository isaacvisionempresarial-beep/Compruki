import type { SizeKind } from "@/lib/catalog";
import type { OrderStatus } from "@/lib/demo-data";
import type { SizeGuide } from "@/lib/order-size-gaps";
import { canEditLines } from "@/lib/order-edit-gates";
import { tallyOrderSizeHolds, type SizeHoldLine } from "@/lib/order-size-queue-holds-tally";
export { pendingSizeHoldPhrase } from "@/lib/order-size-queue-holds-phrase";
export function pendingSizeHolds(orders: Array<{ status: OrderStatus; lines: SizeHoldLine[] }>, guides: SizeGuide[]) {
  const counts = new Map<string, { orders: number; kind: SizeKind }>();
  for (const order of orders) if (canEditLines(order)) tallyOrderSizeHolds(order.lines, guides, counts);
  return counts;
}
