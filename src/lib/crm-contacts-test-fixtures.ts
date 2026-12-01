import type { StoreOrder } from "@/lib/store-order";

export function order(partial: Partial<StoreOrder> & Pick<StoreOrder, "number" | "phone" | "createdAt">): StoreOrder {
  return {
    id: partial.id ?? partial.number,
    number: partial.number,
    idempotencyKey: "k",
    viewToken: "t",
    status: partial.status ?? "confirmado",
    collected: false,
    createdAt: partial.createdAt,
    customerName: partial.customerName ?? "Ana",
    phone: partial.phone,
    city: partial.city ?? "Bogotá",
    address: "Calle 1",
    reference: "",
    lines: [],
    total: partial.total ?? 50_000,
    payment: "contra_entrega",
    history: [],
  } as StoreOrder;
}
