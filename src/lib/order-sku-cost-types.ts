import type { OrderStatus } from "@/lib/demo-data";
import type { CostLine } from "@/lib/order-costs";

export type SkuCostLine = CostLine & {
  quantity?: number;
};

export type SkuCostOrder = {
  number: string;
  status: OrderStatus;
  collected: boolean;
  total: number;
  createdAt: string;
  lines: SkuCostLine[];
  actualShipping?: number;
  collectionCost?: number;
  returnFreight?: number;
  history?: Array<{ at: string; summary: string }>;
};