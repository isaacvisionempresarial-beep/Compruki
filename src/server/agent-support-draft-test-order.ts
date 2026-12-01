import type { StoreOrder } from "@/lib/store-order";

export const supportDraftTestOrder = {
  id: "1",
  number: "PED-1001",
  idempotencyKey: "k",
  viewToken: "t",
  status: "incidencia",
  collected: false,
  createdAt: "2026-11-24T12:00:00.000Z",
  customerName: "Ana Ríos",
  phone: "3001234567",
  city: "Bogotá",
  address: "Calle 1",
  reference: "",
  customerReason: "No llegó el paquete",
  lines: [],
  total: 80_000,
  payment: "contra_entrega",
  history: [],
} as StoreOrder;
