import type { OrderStatus } from "@/lib/demo-data";
import { catalogDriftBlocks } from "@/lib/order-sku-cost-catalog-blocks";
import { CATALOG_DRIFT_HEAD } from "@/lib/order-sku-cost-catalog-head";
import type { SkuCostLine } from "@/lib/order-sku-cost-types";
export function catalogDriftText(products: Array<{ sku: string; title: string; price: number; cost: number; shipping: number; commissions: number }>, orders: Array<{ number: string; status?: OrderStatus; collected?: boolean; lines: Array<Pick<SkuCostLine, "sku" | "unitPrice" | "unitCost" | "unitShipping" | "unitCommissions">> }>) {
  const blocks = catalogDriftBlocks(products, orders);
  if (blocks.length === 0) return "";
  return [...CATALOG_DRIFT_HEAD, "", ...blocks, "", "Guardar la ficha no reescribe lo guardado. No es dinero cobrado."].join("\n").replace(/\n{3,}/g, "\n\n").trim();
}
