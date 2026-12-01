import { readyCostGuide, type CostGuide } from "@/lib/order-costs";
import {
  costPreviewParts,
  type CostPreviewOrder,
} from "@/lib/order-sku-cost-notes-preview-parts";

export type { CostPreviewOrder } from "@/lib/order-sku-cost-notes-preview-parts";
export { costPreviewParts } from "@/lib/order-sku-cost-notes-preview-parts";

export function skuCostPreviewNote(orders: CostPreviewOrder[], sku: string, guide: CostGuide, place = "", rest: CostPreviewOrder[] = []) {
  if (!readyCostGuide(guide)) return "";
  const parts = costPreviewParts(orders, sku, guide, place);
  if (!place) return parts.join(" ");
  const away = costPreviewParts(rest, sku, guide, "");
  if (parts.length === 0 && away.length === 0) return "";
  if (away.length === 0) parts.push("Esta vista no guarda el costo.");
  else parts.push(`Fuera de ${place}: ${away.join(" ")} La ficha también copia esos pedidos. Esta vista no guarda el costo.`);
  return parts.join(" ");
}
