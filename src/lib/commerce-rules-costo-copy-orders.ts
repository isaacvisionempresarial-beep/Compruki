import { order } from "@/lib/commerce-rules-fixtures";

const bareLine = { sku: "SKU-1", title: "Faja", unitPrice: 80_000, quantity: 1 };

export function costoCopyOrders() {
  return {
    bare: order({ status: "confirmado", lines: [bareLine] }),
    quiet: order({ status: "entregado", collected: true, number: "P-2035", providerRef: "DP-35", customerNotifiedAt: "2026-11-20T16:00:00.000Z" }),
    outside: order({ status: "pendiente_confirmacion", number: "P-2104" }),
    costed: order({ status: "confirmado", number: "P-2105", lines: [{ ...bareLine, unitCost: 50_000, unitShipping: 8_000, unitCommissions: 2_000 }] }),
    bareOutside: order({ status: "pendiente_confirmacion", number: "P-2106", lines: [bareLine] }),
    bareCollected: order({ status: "entregado", collected: true, number: "P-2107", lines: [bareLine] }),
  };
}
