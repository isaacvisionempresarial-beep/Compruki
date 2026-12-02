import type { OrderStatus } from "@/lib/demo-data";

export type PendingCheckoutOrder = {
  status: OrderStatus; phone: string; city: string; address: string; department?: string;
  lines: Array<{ sku: string; quantity: number; variant?: string }>; createdAt: string;
};
