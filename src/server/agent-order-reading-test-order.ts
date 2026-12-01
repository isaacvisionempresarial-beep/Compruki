import type { StoreOrder } from "@/lib/store-order";

export const orderReadingTestOrder = {
  id: "1",
  number: "PED-1001",
  idempotencyKey: "k",
  viewToken: "t",
  status: "confirmado",
  collected: false,
  createdAt: "2026-11-24T12:00:00.000Z",
  customerName: "Ana",
  phone: "3001234567",
  city: "Bogotá",
  department: "Cundinamarca",
  address: "Calle 1",
  reference: "",
  lines: [
    {
      sku: "LAM-MES-01",
      title: "Lámpara",
      unitPrice: 80_000,
      quantity: 1,
      unitCost: 30_000,
    },
  ],
  total: 80_000,
  payment: "contra_entrega",
  history: [],
} as StoreOrder;
