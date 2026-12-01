import type { StoreOrder } from "@/lib/store-order";

export function normalizeLoadedBuyerFields(order: StoreOrder) {
  return {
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
  };
}
