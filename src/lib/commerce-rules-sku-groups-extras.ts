import { catalogDriftText, skuCostGroupNote, skuCostGroups, skuCostScope } from "@/lib/store-order";

export function skuGroupsExtras() {
  return {
    emptyNote: skuCostGroupNote(skuCostGroups([{ number: "P-2064", status: "confirmado", unitPrice: 80_000, unitCost: 50_000, unitShipping: 8_000, unitCommissions: 2_000 }], { cost: 50_000, shipping: 8_000, commissions: 2_000 })),
    planned: catalogDriftText([{ sku: "SKU-1", title: "Faja", price: 80_000, cost: 50_000, shipping: 8_000, commissions: 2_000 }], [{ number: "P-2060", status: "confirmado", lines: [{ sku: "SKU-1", unitPrice: 80_000, unitCost: 40_000, unitShipping: 8_000, unitCommissions: 2_000 }] }]),
    scopes: {
      confirmado: skuCostScope("confirmado"), en_transporte: skuCostScope("en_transporte"), entregado: skuCostScope("entregado"),
      pendiente: skuCostScope("pendiente_confirmacion"), cancelado: skuCostScope("cancelado"),
      incidencia: skuCostScope("incidencia"), devuelto: skuCostScope("devuelto"), empty: skuCostScope(undefined),
    },
  };
}
