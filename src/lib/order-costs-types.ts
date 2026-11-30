import type { OrderStatus } from "@/lib/demo-data";

export type CostGuide = {
  sku: string;
  cost: number;
  shipping: number;
  commissions: number;
};

export type CostLine = {
  sku: string;
  title: string;
  unitPrice: number;
  quantity: number;
  variant?: string;
  sizeKind?: import("@/lib/catalog").SizeKind;
  unitCost?: number;
  unitShipping?: number;
  unitCommissions?: number;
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

export type SkuCostScope = "cuentan" | "fuera";

const COST_COUNTED: OrderStatus[] = ["confirmado", "en_preparacion", "en_transporte", "entregado"];
const COST_OUTSIDE: OrderStatus[] = ["pendiente_confirmacion", "cancelado", "incidencia", "devuelto"];

export function lineNeedsCatalogCost(line: Pick<CostLine, "unitCost" | "unitShipping" | "unitCommissions">) {
  return typeof line.unitCost !== "number" || typeof line.unitShipping !== "number" || typeof line.unitCommissions !== "number";
}

export function skuCostScope(status: OrderStatus | undefined): SkuCostScope | null {
  if (!status) return null;
  if (COST_COUNTED.includes(status)) return "cuentan";
  if (COST_OUTSIDE.includes(status)) return "fuera";
  return null;
}