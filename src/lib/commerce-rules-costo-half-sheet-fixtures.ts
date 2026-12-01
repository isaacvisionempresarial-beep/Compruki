import { adoptCatalogCosts, attentionSheetText, catalogCostSummary } from "@/lib/store-order";
import { order } from "@/lib/commerce-rules-fixtures";

export function buildCostoHalfSheetCase() {
  const bare = order({
    status: "confirmado",
    lines: [{ sku: "SKU-1", title: "Faja", unitPrice: 80_000, quantity: 1 }],
  });
  const todayCost = [{ sku: "SKU-1", cost: 50_000, shipping: 8_000, commissions: 2_000 }];
  const halfGuide = [{ sku: "SKU-1", cost: 50_000, shipping: 9_000, commissions: 2_000 }];
  const half = order({
    status: "entregado",
    collected: true,
    number: "P-2108",
    providerRef: "DP-2108",
    customerNotifiedAt: "2026-11-20T16:00:00.000Z",
    id: "88888888-8888-4888-8888-888888888888",
    lines: [{ sku: "SKU-1", title: "Faja", unitPrice: 80_000, quantity: 1, unitShipping: 8_000, unitCommissions: 2_000 }],
  });
  const halfAdopted = adoptCatalogCosts(half, halfGuide);
  const halfOutside = order({
    status: "pendiente_confirmacion",
    number: "P-2109",
    lines: [{ sku: "SKU-1", title: "Faja", unitPrice: 80_000, quantity: 1, unitShipping: 8_000, unitCommissions: 2_000 }],
  });
  const quiet = order({
    status: "entregado",
    collected: true,
    number: "P-2035",
    providerRef: "DP-35",
    customerNotifiedAt: "2026-11-20T16:00:00.000Z",
  });
  return {
    savedMix: catalogCostSummary("reemplazar", half, halfAdopted.lines),
    savedOutside: catalogCostSummary("reemplazar", halfOutside, adoptCatalogCosts(halfOutside, halfGuide).lines),
    savedFill: catalogCostSummary("anotar", bare, adoptCatalogCosts(bare, todayCost).lines),
    quietSheet: attentionSheetText([quiet], [], true, [], todayCost),
    operatorSheet: attentionSheetText([quiet], [], false, [], todayCost),
  };
}
