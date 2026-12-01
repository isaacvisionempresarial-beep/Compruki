import type { StoreOrder } from "@/lib/store-order";

export const followupPriorityTestOrders = [
  {
    id: "1", number: "PED-1001", idempotencyKey: "k", viewToken: "t",
    status: "incidencia", collected: false, createdAt: "2026-11-24T12:00:00.000Z",
    customerName: "Ana", phone: "3001234567", city: "Bogotá", address: "Calle 1", reference: "",
    lines: [], total: 80_000, payment: "contra_entrega", history: [],
  },
  {
    id: "2", number: "PED-1002", idempotencyKey: "k2", viewToken: "t2",
    status: "entregado", collected: true, createdAt: "2026-11-20T12:00:00.000Z",
    customerName: "Luis", phone: "3019998877", city: "Medellín", address: "Calle 2", reference: "",
    lines: [], total: 40_000, payment: "contra_entrega", history: [],
  },
] as StoreOrder[];
