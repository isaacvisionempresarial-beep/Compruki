import {
  resultDriftNote,
  resultsByProduct,
  type CostGuide,
  type PriceGuide,
  type StoreOrder,
} from "@/lib/store-order";
import { outsideCopyNote, periodCostPreview } from "@/components/panel/profitability-screen-shared";

type ResultRow = ReturnType<typeof resultsByProduct>[number];

export function filterProfitabilityVisible(
  results: ResultRow[],
  query: string,
  spanOrders: StoreOrder[],
  orders: StoreOrder[],
  priceGuides: PriceGuide[],
  costGuides: CostGuide[],
) {
  return results.filter(
    (row) =>
      !query ||
      row.title.toLocaleLowerCase("es").includes(query) ||
      row.sku.toLocaleLowerCase("es").includes(query) ||
      row.sources.some((source) => source.number.toLocaleLowerCase("es").includes(query)) ||
      resultDriftNote(spanOrders, row.sku, priceGuides, costGuides).toLocaleLowerCase("es").includes(query) ||
      periodCostPreview(spanOrders, orders, row.sku, costGuides).toLocaleLowerCase("es").includes(query) ||
      outsideCopyNote(orders, row.sku, costGuides).toLocaleLowerCase("es").includes(query),
  );
}

export { profitabilityGuidesFromProducts } from "@/components/panel/use-profitability-screen-data-guides";
