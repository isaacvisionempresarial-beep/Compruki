import { bogotaNow } from "@/lib/catalog";
import type { OrderLine, StoreOrder } from "@/lib/store-order";
import { newHistoryEventId } from "@/server/order-store-io";
import { sizeApplySummary } from "@/server/order-store-customer-size-apply-summary";
export function buildCustomerSizeApplyResult(current: StoreOrder, lines: OrderLine[], changes: Array<{ line: OrderLine; hadChoice: boolean }>) {
  if (changes.length === 0) return { error: null, order: current, saved: false as const, lines };
  const event = { id: newHistoryEventId(), at: bogotaNow(), actorName: current.customerName, summary: sizeApplySummary(changes) };
  return {
    error: null, saved: true as const, lines,
    order: { ...current, lines, history: [event, ...current.history] },
  };
}
