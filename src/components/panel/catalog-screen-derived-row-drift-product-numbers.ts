import { fichaDrift, storedSkuLines, type StoreOrder } from "@/lib/store-order";
import { type CatalogProduct } from "@/lib/catalog";

export function catalogScreenDerivedRowDriftProductNumbers(orders: StoreOrder[], product: CatalogProduct) {
  const drift = fichaDrift(storedSkuLines(orders, product.sku), {
    price: product.price,
    cost: product.cost,
    shipping: product.shipping,
    commissions: product.commissions,
  });
  return {
    drift,
    numbers: [...new Set([...drift.priceNumbers, ...drift.costNumbers])],
    pending: drift.pendingNumbers,
    cancel: drift.cancelNumbers,
    incidence: drift.incidenceNumbers,
    returned: drift.returnedNumbers,
  };
}