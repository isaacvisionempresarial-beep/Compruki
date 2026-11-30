import type { SizeKind } from "@/lib/catalog";
import type { OrderStatus } from "@/lib/demo-data";

export type OrderLine = {
  sku: string;
  title: string;
  unitPrice: number;
  quantity: number;
  variant?: string;
  sizeKind?: SizeKind;
  unitCost?: number;
  unitShipping?: number;
  unitCommissions?: number;
};

export type OrderEvent = {
  id: string;
  at: string;
  actorName: string;
  summary: string;
};

export type StoreOrder = {
  id: string;
  number: string;
  idempotencyKey: string;
  viewToken: string;
  status: OrderStatus;
  collected: boolean;
  createdAt: string;
  customerName: string;
  phone: string;
  document?: string;
  city: string;
  department?: string;
  address: string;
  reference: string;
  lines: OrderLine[];
  total: number;
  payment: "contra_entrega";
  campaignEntry?: boolean;
  providerRef?: string;
  internalNote?: string;
  customerReason?: string;
  buyerNote?: string;
  /** Cuándo el panel marcó que leyó el aviso del comprador. Se limpia si el cliente actualiza el aviso. */
  buyerNoteSeenAt?: string;
  customerNotifiedAt?: string;
  /** Cuenta de comprador (Supabase Auth) que creó el pedido. */
  customerUserId?: string;
  customerEmail?: string;
  actualShipping?: number;
  returnFreight?: number;
  collectionCost?: number;
  history: OrderEvent[];
};