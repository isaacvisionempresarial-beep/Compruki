import type { OrderStatus, Period } from "@/lib/demo-data";
import type { SizeKind } from "@/lib/catalog";

export type {
  ProductResult,
  ProductSource,
  SizeCount,
} from "@/lib/order-close-product-types";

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
