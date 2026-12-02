import { normalizeProviderRef, type StoreOrder } from "@/lib/store-order";
export function normalizeLoadedTextFields(order: StoreOrder) {
  return {
    department: typeof order.department === "string" && order.department.trim() ? order.department.trim().replace(/\s+/g, " ") : undefined,
    document: typeof order.document === "string" && /^\d{6,10}$/.test(order.document.trim()) ? order.document.trim() : undefined,
    providerRef: typeof order.providerRef === "string" && normalizeProviderRef(order.providerRef) ? normalizeProviderRef(order.providerRef) : undefined,
    internalNote: typeof order.internalNote === "string" && order.internalNote.trim() ? order.internalNote.trim() : undefined,
    customerReason: typeof order.customerReason === "string" && order.customerReason.trim() ? order.customerReason.trim().replace(/\s+/g, " ") : undefined,
  };
}
