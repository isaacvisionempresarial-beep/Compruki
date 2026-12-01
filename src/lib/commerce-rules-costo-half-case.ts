import {
  adoptCatalogCosts,
  attentionQueues,
  attentionSheetText,
  catalogCostMix,
  orderCostCopyNote,
} from "@/lib/store-order";
import { order } from "@/lib/commerce-rules-fixtures";

export function buildCostoHalfCase() {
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
  const halfNote = orderCostCopyNote(half, halfGuide);
  const halfQueues = attentionQueues([half], [], true, halfGuide);
  const halfSheet = attentionSheetText([half], [], true, [], halfGuide);
  const halfOutside = order({
    status: "pendiente_confirmacion",
    number: "P-2109",
    lines: [{ sku: "SKU-1", title: "Faja", unitPrice: 80_000, quantity: 1, unitShipping: 8_000, unitCommissions: 2_000 }],
  });
  return {
    half,
    halfGuide,
    halfAdopted,
    halfNote,
    halfQueues,
    halfSheet,
    outsideMix: orderCostCopyNote(halfOutside, halfGuide),
    mix: catalogCostMix(half.lines, halfAdopted.lines),
  };
}
