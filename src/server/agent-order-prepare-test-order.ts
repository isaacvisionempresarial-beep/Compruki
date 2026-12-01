import type { StoreOrder } from "@/lib/store-order";

export const orderPrepareTestOrder = {
  id: "1",
  number: "PED-2001",
  idempotencyKey: "k",
  viewToken: "t",
  status: "confirmado",
  collected: false,
  createdAt: "2026-11-24T12:00:00.000Z",
  customerName: "Ana Ríos",
  phone: "3001234567",
  city: "Bogotá",
  department: "Cundinamarca",
  address: "Calle 1",
  reference: "",
  providerRef: "DR-99",
  lines: [{ sku: "SKU-1", title: "Chaqueta", quantity: 1, unitPrice: 80_000 }],
  total: 80_000,
  payment: "contra_entrega",
  history: [],
} as StoreOrder;
