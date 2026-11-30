import {
  outsideCostCopyNote,
  skuCostPreviewNote,
  storedSkuLines,
  type CostGuide,
  type StoreOrder,
} from "@/lib/store-order";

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