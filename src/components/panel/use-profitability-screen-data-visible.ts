import { resultDriftNote, resultsByProduct, type CostGuide, type PriceGuide, type StoreOrder } from "@/lib/store-order";
import { outsideCopyNote, periodCostPreview } from "@/components/panel/profitability-screen-shared";

type ResultRow = ReturnType<typeof resultsByProduct>[number];

export function filterProfitabilityVisible(results: ResultRow[], query: string, spanOrders: StoreOrder[], orders: StoreOrder[], priceGuides: PriceGuide[], costGuides: CostGuide[]) {
  const has = (value: string) => value.toLocaleLowerCase("es").includes(query);
  return results.filter((row) => !query || has(row.title) || has(row.sku) || row.sources.some((source) => has(source.number)) ||
    has(resultDriftNote(spanOrders, row.sku, priceGuides, costGuides)) || has(periodCostPreview(spanOrders, orders, row.sku, costGuides)) || has(outsideCopyNote(orders, row.sku, costGuides)));
}

export { profitabilityGuidesFromProducts } from "@/components/panel/use-profitability-screen-data-guides";
