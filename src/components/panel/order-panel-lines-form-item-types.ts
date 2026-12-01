import type { SizeKind } from "@/lib/catalog";

export type DraftLine = {
  sku: string;
  title: string;
  unitPrice: number;
  quantity: string;
  variant?: string;
  sourceVariant: string;
  sizeKind?: SizeKind;
  unitCost?: number;
  unitShipping?: number;
  unitCommissions?: number;
};