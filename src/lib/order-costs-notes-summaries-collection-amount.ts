import type { CostLine } from "@/lib/order-costs-types";
import { needsCatalogCost } from "@/lib/order-costs-adopt";
import { formatCop } from "@/lib/format";

export function collectionAmountSummary(order: { lines: CostLine[] }, amount: number | null) {
  if (amount === null) {
    return needsCatalogCost(order)
      ? "Quitó el recaudo real. El pedido sigue fuera de la utilidad realizada. No es dinero cobrado."
      : "Quitó el recaudo real. La utilidad vuelve a usar las comisiones estimadas. No es dinero cobrado.";
  }
  return needsCatalogCost(order)
    ? `Anotó el recaudo real en ${formatCop(amount)}. Sin el costo del producto no entra en la utilidad realizada. No es dinero cobrado.`
    : `Anotó el recaudo real en ${formatCop(amount)}. Reemplaza las comisiones estimadas en la utilidad realizada. No es dinero cobrado.`;
}
