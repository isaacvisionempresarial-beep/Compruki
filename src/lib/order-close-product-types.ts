import type { OrderStatus } from "@/lib/demo-data";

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
