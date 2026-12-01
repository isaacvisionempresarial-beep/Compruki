import { adoptCatalogCosts, adoptSkuCosts } from "@/lib/store-order";
import { order } from "@/lib/commerce-rules-fixtures";

const costs = { unitCost: 40_000, unitShipping: 8_000, unitCommissions: 2_000 };
const faja = { sku: "SKU-1", title: "Faja", unitPrice: 80_000, quantity: 1 };

export function buildAdoptCostsCase() {
  const current = order({ status: "confirmado", number: "P-2032" });
  const bare = order({ status: "confirmado", lines: [faja] });
  const sameCosts = [{ sku: "SKU-1", cost: 40_000, shipping: 8_000, commissions: 2_000 }];
  const skuGuide = { sku: "SKU-1", cost: 50_000, shipping: 8_000, commissions: 2_000 };
  const otherLine = order({
    status: "confirmado",
    lines: [
      { ...faja, ...costs },
      { sku: "OTRO", title: "Otra", unitPrice: 10_000, quantity: 1, unitCost: 1_000, unitShipping: 1_000, unitCommissions: 1_000 },
    ],
  });
  const priceOnly = order({ status: "confirmado", lines: [{ ...faja, unitPrice: 90_000, ...costs }] });
  return {
    current,
    bare,
    sameCosts,
    skuGuide,
    replaced: adoptCatalogCosts(current, [skuGuide]),
    filled: adoptCatalogCosts(bare, [skuGuide]),
    skuReplaced: adoptSkuCosts(current, "sku-1", skuGuide),
    onlySku: adoptSkuCosts(otherLine, "SKU-1", { sku: "SKU-1", cost: 50_000, shipping: 9_000, commissions: 2_000 }),
    priceKept: adoptSkuCosts(priceOnly, "SKU-1", { sku: "SKU-1", cost: 40_000, shipping: 8_000, commissions: 2_000 }),
  };
}
