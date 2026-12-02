import { bogotaNow } from "@/lib/catalog";
import type { StoreOrder } from "@/lib/store-order";
import { keptTotalNote, newHistoryEventId } from "@/server/order-store-io";
import { sameDelivery } from "@/server/order-store-customer-delivery-same";

export function deliveryCorrection(current: StoreOrder, next: Parameters<typeof sameDelivery>[1]): StoreOrder {
  if (sameDelivery(current, next)) return current;
  return { ...current, ...next, department: next.department || undefined, document: next.document || undefined, history: [{ id: newHistoryEventId(), at: bogotaNow(), actorName: current.customerName, summary: keptTotalNote("Corrigió sus datos de entrega.") }, ...current.history], };
}
