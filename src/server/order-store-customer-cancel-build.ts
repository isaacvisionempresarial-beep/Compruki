import { bogotaNow } from "@/lib/catalog";
import type { StoreOrder } from "@/lib/store-order";
import { newHistoryEventId } from "@/server/order-store-io";
const SUMMARY = "Canceló su pedido antes de la confirmación. Deja de sumar en las ventas. El total guardado no cambió. Nadie cobra en la tienda.";
export function buildCancelledByCustomer(current: StoreOrder, cancelled: StoreOrder, customerReason: string): StoreOrder {
  const event = { id: newHistoryEventId(), at: bogotaNow(), actorName: current.customerName, summary: SUMMARY };
  const order: StoreOrder = { ...cancelled, customerReason, history: [event, ...current.history] };
  delete order.customerNotifiedAt;
  return order;
}
