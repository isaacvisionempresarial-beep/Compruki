import {
  outsideCostCopyNote,
  resultDriftNote,
  skuCostPreviewNote,
  storedSkuLines,
  type CostGuide,
  type PriceGuide,
  type ProductResult,
  type StoreOrder,
} from "@/lib/store-order";
import { formatCop } from "@/lib/format";

export const homeProductGrid = "md:grid-cols-[minmax(0,1.4fr)_minmax(7.5rem,1fr)_minmax(7.5rem,1fr)_minmax(7.5rem,1fr)]";

export function outsideCopyNote(all: StoreOrder[], sku: string, guides: CostGuide[]) {
  const guide = guides.find((item) => item.sku === sku);
  if (!guide) return "";
  return outsideCostCopyNote(storedSkuLines(all, sku), guide);
}

export function periodCostPreview(shown: StoreOrder[], all: StoreOrder[], sku: string, guides: CostGuide[]) {
  const guide = guides.find((item) => item.sku === sku);
  if (!guide) return "";
  const seen = new Set(shown.map((order) => order.number));
  return skuCostPreviewNote(shown, sku, guide, "este período", all.filter((order) => !seen.has(order.number)));
}

export function productSearchHaystack(
  row: ProductResult,
  storeInPeriod: StoreOrder[],
  storeOrders: StoreOrder[],
  priceGuides: PriceGuide[],
  costGuides: CostGuide[],
) {
  return [
    row.title,
    row.sku,
    resultDriftNote(storeInPeriod, row.sku, priceGuides, costGuides),
    periodCostPreview(storeInPeriod, storeOrders, row.sku, costGuides),
    outsideCopyNote(storeOrders, row.sku, costGuides),
    ...row.sizes.map((size) => size.label),
    ...row.sources.map((source) => source.number),
  ];
}

export function productFigure(units: number, missing: number, amount: number) {
  if (units === 0) return formatCop(0);
  if (missing === units) return "sin costo guardado";
  return formatCop(amount);
}