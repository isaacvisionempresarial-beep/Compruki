import type { CostGuide } from "@/lib/order-costs";
import { buildCostPreviewParts } from "@/lib/order-sku-cost-notes-preview-parts-build";
import { scanCostPreview } from "@/lib/order-sku-cost-notes-preview-parts-scan";
import type { CostPreviewOrder } from "@/lib/order-sku-cost-notes-preview-parts-type";

export type { CostPreviewOrder } from "@/lib/order-sku-cost-notes-preview-parts-type";

export function costPreviewParts(orders: CostPreviewOrder[], sku: string, guide: CostGuide, place: string) {
  return buildCostPreviewParts({ ...scanCostPreview(orders, sku, guide), countedWhere: place ? ` de ${place}` : "" });
}
