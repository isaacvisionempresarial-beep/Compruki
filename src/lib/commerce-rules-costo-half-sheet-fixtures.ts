import { adoptCatalogCosts, attentionSheetText, catalogCostSummary } from "@/lib/store-order";
import { costoHalfSheetOrders } from "@/lib/commerce-rules-costo-half-sheet-orders";

export function buildCostoHalfSheetCase() {
  const { bare, todayCost, halfGuide, half, halfOutside, quiet } = costoHalfSheetOrders();
  return {
    savedMix: catalogCostSummary("reemplazar", half, adoptCatalogCosts(half, halfGuide).lines),
    savedOutside: catalogCostSummary("reemplazar", halfOutside, adoptCatalogCosts(halfOutside, halfGuide).lines),
    savedFill: catalogCostSummary("anotar", bare, adoptCatalogCosts(bare, todayCost).lines),
    quietSheet: attentionSheetText([quiet], [], true, [], todayCost),
    operatorSheet: attentionSheetText([quiet], [], false, [], todayCost),
  };
}
