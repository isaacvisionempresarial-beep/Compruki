import { adoptCatalogCosts, adoptSkuCosts } from "@/lib/store-order";
import { order } from "@/lib/commerce-rules-fixtures";
import { adoptSkuExtraCases, faja } from "@/lib/commerce-rules-adopt-costs-extra";

export function buildAdoptCostsCase() {
  const current = order({ status: "confirmado", number: "P-2032" });
  const bare = order({ status: "confirmado", lines: [faja] });
  const sameCosts = [{ sku: "SKU-1", cost: 40_000, shipping: 8_000, commissions: 2_000 }], skuGuide = { sku: "SKU-1", cost: 50_000, shipping: 8_000, commissions: 2_000 };
  return {
    current, bare, sameCosts, skuGuide, ...adoptSkuExtraCases(),
    replaced: adoptCatalogCosts(current, [skuGuide]), filled: adoptCatalogCosts(bare, [skuGuide]),
    skuReplaced: adoptSkuCosts(current, "sku-1", skuGuide),
  };
}
