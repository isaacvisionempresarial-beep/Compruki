import type { CloseOrder, OrderSpan } from "@/lib/order-close";
import type { CostGuide } from "@/lib/order-costs";
import { resultDriftNote, storedSkuLines, type PriceGuide } from "@/lib/order-drift";
import { outsideCostCopyNote, skuCostPreviewNote } from "@/lib/order-sku-cost";
import type { ProductResult } from "@/lib/order-close-types";
import { closeProductSummaryLines } from "@/lib/order-sheets-close-products-row-lines";

export function closeProductRowBlock<T extends CloseOrder>(row: ProductResult, orders: T[], span: OrderSpan, priceGuides: PriceGuide[], costGuides: CostGuide[], rest: T[]) {
  const summary = closeProductSummaryLines(row);
  const drift = resultDriftNote(orders, row.sku, priceGuides, costGuides);
  const guide = costGuides.find((item) => item.sku === row.sku);
  const preview = guide ? skuCostPreviewNote(orders, row.sku, guide, span === "todo" ? "" : "este período", span === "todo" ? [] : rest) : "";
  return [
    `${row.title} (${row.sku})`,
    summary.sources,
    summary.estimated,
    summary.realized,
    summary.returned,
    ...(drift ? [drift] : []),
    ...(preview ? [preview] : []),
    ...(guide ? [outsideCostCopyNote(storedSkuLines([...orders, ...rest], row.sku), guide)].filter(Boolean) : []),
    "",
  ];
}
