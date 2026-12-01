import {
  fichaDriftNote,
  outsideCostCopyNote,
  skuCostGroupNote,
  skuCostGroups,
  skuCostPreviewNote,
  storedSkuLines,
  type StoreOrder,
} from "@/lib/store-order";
import { type CatalogProduct } from "@/lib/catalog";
import type { CatalogRowDrift } from "@/components/panel/catalog-screen-derived-types";
import { catalogScreenDerivedRowDriftProductNumbers } from "@/components/panel/catalog-screen-derived-row-drift-product-numbers";

type CatalogRowDriftEntry = NonNullable<CatalogRowDrift extends Map<string, infer V> ? V : never>;

export function catalogScreenDerivedRowDriftProduct(
  orders: StoreOrder[],
  product: CatalogProduct,
): CatalogRowDriftEntry | undefined {
  const { drift, numbers, pending, cancel, incidence, returned } = catalogScreenDerivedRowDriftProductNumbers(
    orders,
    product,
  );
  const note = fichaDriftNote(drift, product.price);
  if (!note) return undefined;
  const skuLines = storedSkuLines(orders, product.sku);
  const costShape = { cost: product.cost, shipping: product.shipping, commissions: product.commissions };
  return {
    note,
    plan: skuCostGroupNote(skuCostGroups(skuLines, costShape)),
    preview: skuCostPreviewNote(orders, product.sku, { sku: product.sku, ...costShape }),
    outside: outsideCostCopyNote(skuLines, costShape),
    numbers,
    pending,
    cancel,
    incidence,
    returned,
  };
}