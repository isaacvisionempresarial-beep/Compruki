import type { OrderStatus } from "@/lib/demo-data";

export type PriceGuide = { sku: string; price: number };

export type DriftLine = {
  sku: string;
  title: string;
  unitPrice: number;
  unitCost?: number;
  unitShipping?: number;
  unitCommissions?: number;
};

export type StoredSkuLine = {
  number: string;
  status?: OrderStatus;
  collected?: boolean;
  unitPrice: number;
  unitCost?: number;
  unitShipping?: number;
  unitCommissions?: number;
};