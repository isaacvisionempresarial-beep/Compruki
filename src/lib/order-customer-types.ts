/** Tipos de vista pública del pedido para el comprador. */
import type { SizeKind } from "@/lib/catalog";
import type { OrderStatus } from "@/lib/demo-data";

export type CustomerOrderLine = {
  sku: string;
  title: string;
  unitPrice: number;
  quantity: number;
  variant?: string;
  sizeKind?: SizeKind;
};

export type CustomerOrder = {
  id: string;
  number: string;
  status: OrderStatus;
  createdAt: string;
  customerName: string;
  phone: string;
  document: string;
  city: string;
  department: string;
  address: string;
  reference: string;
  customerReason: string;
  buyerNote: string;
  cancelledByCustomer: boolean;
  collected: boolean;
  lines: CustomerOrderLine[];
  total: number;
  payment: "contra_entrega";
};

export type CustomerStep = { label: string; state: "hecho" | "ahora" | "despues" };