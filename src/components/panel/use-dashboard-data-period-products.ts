import { useMemo } from "react";
import { productSearchHaystack } from "@/components/panel/dashboard-products";
import {
  resultsByProduct,
  type CostGuide,
  type PriceGuide,
  type SizeGuide,
  type StoreOrder,
} from "@/lib/store-order";

export function useDashboardPeriodProductResults({
  storeInPeriod,
  storeOrders,
  sizeGuides,
  priceGuides,
  costGuides,
  query,
}: {
  storeInPeriod: StoreOrder[];
  storeOrders: StoreOrder[];
  sizeGuides: SizeGuide[];
  priceGuides: PriceGuide[];
  costGuides: CostGuide[];
  query: string;
}) {
  const productRows = useMemo(() => resultsByProduct(storeInPeriod, sizeGuides), [storeInPeriod, sizeGuides]);
  const productResults = useMemo(() => {
    if (!query) return productRows;
    return productRows.filter((row) =>
      productSearchHaystack(row, storeInPeriod, storeOrders, priceGuides, costGuides).some((value) =>
        value.toLocaleLowerCase("es").includes(query),
      ),
    );
  }, [costGuides, priceGuides, productRows, query, storeInPeriod, storeOrders]);
  return { productRows, productResults };
}
