/** Tipos de entrada para checkout y borrador de entrega. */

export type CheckoutInput = {
  idempotencyKey: string;
  customerName: string;
  phone: string;
  document: string;
  city: string;
  department: string;
  address: string;
  reference: string;
  accepted: boolean;
  lines: Array<{ sku: string; quantity: number; variant?: string }>;
  campaignSkus?: string[];
};

export type DeliveryDraft = {
  customerName: string;
  phone: string;
  city: string;
  department: string;
  address: string;
  reference: string;
  document: string;
};