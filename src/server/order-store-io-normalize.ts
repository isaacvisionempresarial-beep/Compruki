import type { StoreOrder } from "@/lib/store-order";
import { normalizeLoadedBuyerFields } from "@/server/order-store-io-normalize-buyer";
import { normalizeLoadedTextFields } from "@/server/order-store-io-normalize-fields";
export function normalizeLoadedOrder(order: StoreOrder): StoreOrder {
  return {
    ...order,
    collected: order.collected === true,
    ...normalizeLoadedTextFields(order),
    ...normalizeLoadedBuyerFields(order),
    history: Array.isArray(order.history) ? order.history : [],
  };
}
