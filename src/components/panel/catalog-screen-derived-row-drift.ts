import {
  fichaDrift,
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

export type { CatalogRowDrift } from "@/components/panel/catalog-screen-derived-types";

export function buildCatalogRowDrift(orders: StoreOrder[], products: CatalogProduct[]): CatalogRowDrift {
  const notes: CatalogRowDrift = new Map();
  for (const product of products) {
    const drift = fichaDrift(storedSkuLines(orders, product.sku), {
      price: product.price,
      cost: product.cost,
      shipping: product.shipping,
      commissions: product.commissions,
    });
    const note = fichaDriftNote(drift, product.price);
    if (!note) continue;
    notes.set(product.sku, {
      note,
      plan: skuCostGroupNote(
        skuCostGroups(storedSkuLines(orders, product.sku), {
          cost: product.cost,
          shipping: product.shipping,
          commissions: product.commissions,
        }),
      ),
      preview: skuCostPreviewNote(orders, product.sku, {
        sku: product.sku,
        cost: product.cost,
        shipping: product.shipping,
        commissions: product.commissions,
      }),
      outside: outsideCostCopyNote(storedSkuLines(orders, product.sku), {
        cost: product.cost,
        shipping: product.shipping,
        commissions: product.commissions,
      }),
      numbers: [...new Set([...drift.priceNumbers, ...drift.costNumbers])],
      pending: drift.pendingNumbers,
      cancel: drift.cancelNumbers,
      incidence: drift.incidenceNumbers,
      returned: drift.returnedNumbers,
    });
  }
  return notes;
}