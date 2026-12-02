import type { OrderStatus } from "@/lib/demo-data";

export type SkuCostScope = "cuentan" | "fuera";

const COST_COUNTED: OrderStatus[] = ["confirmado", "en_preparacion", "en_transporte", "entregado"];
const COST_OUTSIDE: OrderStatus[] = ["pendiente_confirmacion", "cancelado", "incidencia", "devuelto"];

export function skuCostScope(status: OrderStatus | undefined): SkuCostScope | null {
  if (!status) return null;
  if (COST_COUNTED.includes(status)) return "cuentan";
  if (COST_OUTSIDE.includes(status)) return "fuera";
  return null; }
