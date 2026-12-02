import { adoptSkuCosts } from "@/lib/store-order";
import { order } from "@/lib/commerce-rules-fixtures";

export const faja = { sku: "SKU-1", title: "Faja", unitPrice: 80_000, quantity: 1 };
const costs = { unitCost: 40_000, unitShipping: 8_000, unitCommissions: 2_000 };

export function adoptSkuExtraCases() {
  const otherLine = order({ status: "confirmado", lines: [{ ...faja, ...costs }, { sku: "OTRO", title: "Otra", unitPrice: 10_000, quantity: 1, unitCost: 1_000, unitShipping: 1_000, unitCommissions: 1_000 }] });
  const priceOnly = order({ status: "confirmado", lines: [{ ...faja, unitPrice: 90_000, ...costs }] });
  return {
    onlySku: adoptSkuCosts(otherLine, "SKU-1", { sku: "SKU-1", cost: 50_000, shipping: 9_000, commissions: 2_000 }),
    priceKept: adoptSkuCosts(priceOnly, "SKU-1", { sku: "SKU-1", cost: 40_000, shipping: 8_000, commissions: 2_000 }),
  };
}
