import { normalizeProviderRef, type StoreOrder } from "@/lib/store-order";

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
    buyerNote:
      typeof order.buyerNote === "string" && order.buyerNote.trim() && order.buyerNote.trim().replace(/\s+/g, " ").length <= 160
        ? order.buyerNote.trim().replace(/\s+/g, " ")
        : undefined,
    buyerNoteSeenAt:
      typeof order.buyerNoteSeenAt === "string" && /^\d{4}-\d{2}-\d{2}T/.test(order.buyerNoteSeenAt)
        ? order.buyerNoteSeenAt
        : undefined,
    customerNotifiedAt: typeof order.customerNotifiedAt === "string" && /^\d{4}-\d{2}-\d{2}T/.test(order.customerNotifiedAt) ? order.customerNotifiedAt : undefined,
    customerUserId:
      typeof order.customerUserId === "string" && /^[0-9a-f-]{36}$/i.test(order.customerUserId)
        ? order.customerUserId
        : undefined,
    customerEmail:
      typeof order.customerEmail === "string" && order.customerEmail.includes("@")
        ? order.customerEmail.trim().toLowerCase().slice(0, 160)
        : undefined,
    history: Array.isArray(order.history) ? order.history : [],
  };
}
