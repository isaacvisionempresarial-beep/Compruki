import { bogotaNow } from "@/lib/catalog";
import { collectionMarkSummary, type OrderAction, type StoreOrder } from "@/lib/store-order";
import { newHistoryEventId } from "@/server/order-store-io";
import { saleStopSummary } from "@/server/order-store-panel-status-update-helpers";

export function buildUpdatedOrder(current: StoreOrder, next: StoreOrder, action: OrderAction, appliedSummary: string, customerReason: string | undefined, actorName: string): StoreOrder {
  const summary = action === "cobrar" || action === "quitar_cobro"
    ? collectionMarkSummary(current, action === "cobrar") : saleStopSummary(action, appliedSummary, current.collected);
  const order: StoreOrder = { ...next, history: [{ id: newHistoryEventId(), at: bogotaNow(), actorName, summary }, ...current.history] };
  if (customerReason) order.customerReason = customerReason;
  else if (action !== "resolver") delete order.customerReason;
  if (order.status !== current.status || order.collected !== current.collected) delete order.customerNotifiedAt;
  return order;
}
