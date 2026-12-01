import type { OrderStatus } from "@/lib/demo-data";

export { skuCostScope, type SkuCostScope } from "@/lib/order-costs-scope";

export type CostGuide = { sku: string; cost: number; shipping: number; commissions: number };

export type CostLine = {
  sku: string;
  title: string;
  unitPrice: number;
  quantity: number;
  variant?: string;
  sizeKind?: import("@/lib/catalog").SizeKind;
  unitCost?: number; unitShipping?: number; unitCommissions?: number;
};

export type CostOrder = {
  status: OrderStatus;
  collected: boolean;
  total: number;
  lines: CostLine[];
  history?: Array<{ summary: string }>;
  actualShipping?: number;
  collectionCost?: number;
  returnFreight?: number;
};

export function lineNeedsCatalogCost(line: Pick<CostLine, "unitCost" | "unitShipping" | "unitCommissions">) {
  return typeof line.unitCost !== "number" || typeof line.unitShipping !== "number" || typeof line.unitCommissions !== "number";
}
