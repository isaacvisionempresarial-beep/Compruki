import { productSearchHaystack } from "@/components/panel/dashboard-products";
import {
  resultsByProduct,
  widerPeriodWithResults,
  type CloseBasis,
  type CostGuide,
  type PriceGuide,
  type SizeGuide,
  type StoreOrder,
} from "@/lib/store-order";
import type { Period } from "@/lib/demo-data";

export function dashboardProductRows(
  storeInPeriod: StoreOrder[],
  sizeGuides: SizeGuide[],
  storeOrders: StoreOrder[],
  storePeriod: Period,
  today: string,
  basis: CloseBasis,
) {
  const productRows = resultsByProduct(storeInPeriod, sizeGuides);
  const widerStorePeriod =
    productRows.length === 0 ? widerPeriodWithResults(storeOrders, storePeriod, sizeGuides, today, basis) : null;
  return { productRows, widerStorePeriod };
}

export function filterDashboardProductResults(
  productRows: ReturnType<typeof resultsByProduct>,
  query: string,
  storeInPeriod: StoreOrder[],
  storeOrders: StoreOrder[],
  priceGuides: PriceGuide[],
  costGuides: CostGuide[],
) {
  if (!query) return productRows;
  return productRows.filter((row) =>
    productSearchHaystack(row, storeInPeriod, storeOrders, priceGuides, costGuides).some((value) =>
      value.toLocaleLowerCase("es").includes(query),
    ),
  );
}
