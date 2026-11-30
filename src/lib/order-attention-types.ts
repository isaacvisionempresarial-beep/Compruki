import type { OrderStatus } from "@/lib/demo-data";
import type { CostLine } from "@/lib/order-costs";

export type AttentionOrder = {
  id: string;
  number: string;
  status: OrderStatus;
  collected: boolean;
  customerName: string;
  phone: string;
  city: string;
  address: string;
  reference: string;
  createdAt: string;
  department?: string;
  providerRef?: string;
  customerReason?: string;
  returnFreight?: number;
  buyerNote?: string;
  buyerNoteSeenAt?: string;
  customerNotifiedAt?: string;
  campaignEntry?: boolean;
  history?: Array<{ summary: string }>;
  lines: CostLine[];
  total: number;
  actualShipping?: number;
  collectionCost?: number;
  idempotencyKey?: string;
  viewToken?: string;
  document?: string;
  payment?: "contra_entrega";
  internalNote?: string;
};

export type AttentionRow<T extends AttentionOrder = AttentionOrder> = {
  order: T;
  note: string;
  also: string[];
  cta: string;
};