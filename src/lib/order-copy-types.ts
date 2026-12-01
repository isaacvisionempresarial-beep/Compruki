import type { OrderStatus } from "@/lib/demo-data";

export type CopyLine = {
  sku: string;
  title: string;
  unitPrice: number;
  quantity: number;
  variant?: string;
  sizeKind?: import("@/lib/catalog").SizeKind;
};

export type CopyOrder = {
  number: string;
  customerName: string;
  phone: string;
  document?: string;
  department?: string;
  city: string;
  address: string;
  reference: string;
  lines: CopyLine[];
  total: number;
  providerRef?: string;
  status?: OrderStatus;
};
