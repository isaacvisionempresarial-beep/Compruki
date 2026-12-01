import type { OrderStatus } from "@/lib/demo-data";
import type { CustomerOrderLine } from "@/lib/order-customer-types";

export type CustomerOrderInput = {
  id: string;
  number: string;
  status: OrderStatus;
  createdAt: string;
  customerName: string;
  phone: string;
  document?: string;
  city: string;
  department?: string;
  address: string;
  reference: string;
  customerReason?: string;
  buyerNote?: string;
  collected: boolean;
  history?: Array<{ summary: string }>;
  lines: CustomerOrderLine[];
  total: number;
  payment: "contra_entrega";
};
