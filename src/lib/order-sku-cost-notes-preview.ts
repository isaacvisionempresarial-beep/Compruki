import { readyCostGuide, type CostGuide } from "@/lib/order-costs";
import { costPreviewParts, type CostPreviewOrder } from "@/lib/order-sku-cost-notes-preview-parts";
export { costPreviewParts, type CostPreviewOrder } from "@/lib/order-sku-cost-notes-preview-parts";
export function skuCostPreviewNote(orders: CostPreviewOrder[], sku: string, guide: CostGuide, place = "", rest: CostPreviewOrder[] = []) {
  if (!readyCostGuide(guide)) return "";
  const parts = costPreviewParts(orders, sku, guide, place);
  if (!place) return parts.join(" ");
  const away = costPreviewParts(rest, sku, guide, "");
  if (parts.length === 0 && away.length === 0) return "";
  parts.push(away.length === 0 ? "Esta vista no guarda el costo." : `Fuera de ${place}: ${away.join(" ")} La ficha también copia esos pedidos. Esta vista no guarda el costo.`);
  return parts.join(" ");
}
