import type { OrderStatus, Period } from "@/lib/demo-data";
import type { SizeKind } from "@/lib/catalog";

export type CloseOrder = {
  number: string;
  status: OrderStatus;
  collected: boolean;
  createdAt: string;
  total: number;
  history?: Array<{ at: string; summary: string }>;
  lines: Array<{
    sku: string;
    title: string;
    unitPrice: number;
    quantity: number;
    variant?: string;
    sizeKind?: SizeKind;
    unitCost?: number;
    unitShipping?: number;
    unitCommissions?: number;
  }>;
  actualShipping?: number;
  collectionCost?: number;
  returnFreight?: number;
};

export type OrderSpan = Period | "todo";
export type CloseBasis = "creados" | "movidos";

export type SizeCount = {
  label: string;
  confirmedUnits: number;
  returnedUnits: number;
};

export type ProductSource = {
  number: string;
  status: OrderStatus;
  confirmed: boolean;
  realized: boolean;
  returned: boolean;
  missingCost: boolean;
};

export type ProductResult = {
  sku: string;
  title: string;
  confirmedUnits: number;
  confirmedAmount: number;
  estimatedMargin: number;
  estimatedMissingUnits: number;
  realizedUnits: number;
  realizedMargin: number;
  realizedMissingUnits: number;
  returnedUnits: number;
  returnedAmount: number;
  returnFreight: number;
  sizes: SizeCount[];
  sources: ProductSource[];
};