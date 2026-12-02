import { catalogDriftText, skuCostGroupNote, skuCostGroups } from "@/lib/store-order";
import { skuGroupsCostLines, skuGroupsDriftSource } from "@/lib/commerce-rules-sku-groups-fixtures-data";
import { skuGroupsExtras } from "@/lib/commerce-rules-sku-groups-extras";

export function buildSkuGroupsCase() {
  const groups = skuCostGroups(skuGroupsCostLines, { cost: 50_000, shipping: 8_000, commissions: 2_000 });
  return {
    copied: catalogDriftText([{ sku: "SKU-1", title: "Faja", price: 90_000, cost: 40_000, shipping: 8_000, commissions: 2_000 }], skuGroupsDriftSource),
    samePrice: catalogDriftText([{ sku: "SKU-1", title: "Faja", price: 80_000, cost: 40_000, shipping: 8_000, commissions: 2_000 }], skuGroupsDriftSource),
    groups,
    groupNote: skuCostGroupNote(groups),
    ...skuGroupsExtras(),
  };
}
