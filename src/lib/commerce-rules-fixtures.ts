import type { CheckoutInput, StoreOrder } from "@/lib/store-order";

export function order(partial: Partial<StoreOrder> & Pick<StoreOrder, "status">): StoreOrder {
  return {
    id: "11111111-1111-4111-8111-111111111111",
    number: "P-2001",
    idempotencyKey: "22222222-2222-4222-8222-222222222222",
    viewToken: "secreto-del-cliente",
    collected: false,
    createdAt: "2026-11-20T15:00:00.000Z",
    customerName: "Ana Ruiz",
    phone: "3001234567",
    city: "Cali",
    department: "Valle del Cauca",
    address: "Calle 10 # 20-30",
    reference: "",
    lines: [
      {
        sku: "SKU-1",
        title: "Faja",
        unitPrice: 80_000,
        quantity: 1,
        unitCost: 40_000,
        unitShipping: 8_000,
        unitCommissions: 2_000,
      },
    ],
    total: 80_000,
    payment: "contra_entrega",
    history: [],
    ...partial,
  };
}

export function checkout(partial: Partial<CheckoutInput> = {}): CheckoutInput {
  return {
    idempotencyKey: "33333333-3333-4333-8333-333333333333",
    customerName: "Ana Ruiz",
    phone: "3001234567",
    document: "",
    city: "Cali",
    department: "Valle",
    address: "Calle 10 # 20-30",
    reference: "",
    accepted: true,
    lines: [{ sku: "SKU-1", quantity: 1, variant: "Negro L" }],
    ...partial,
  };
}
