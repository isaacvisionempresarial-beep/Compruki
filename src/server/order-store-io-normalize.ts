import { normalizeProviderRef, type StoreOrder } from "@/lib/store-order";
import { normalizeLoadedBuyerFields } from "@/server/order-store-io-normalize-buyer";

export function normalizeLoadedOrder(order: StoreOrder): StoreOrder {
  return {
    ...order,
    collected: order.collected === true,
    department:
      typeof order.department === "string" && order.department.trim()
        ? order.department.trim().replace(/\s+/g, " ")
        : undefined,
    document: typeof order.document === "string" && /^\d{6,10}$/.test(order.document.trim()) ? order.document.trim() : undefined,
    providerRef: typeof order.providerRef === "string" && normalizeProviderRef(order.providerRef) ? normalizeProviderRef(order.providerRef) : undefined,
    internalNote: typeof order.internalNote === "string" && order.internalNote.trim() ? order.internalNote.trim() : undefined,
    customerReason: typeof order.customerReason === "string" && order.customerReason.trim() ? order.customerReason.trim().replace(/\s+/g, " ") : undefined,
    ...normalizeLoadedBuyerFields(order),
    history: Array.isArray(order.history) ? order.history : [],
  };
}
