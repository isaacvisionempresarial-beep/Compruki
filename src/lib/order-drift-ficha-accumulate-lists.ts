import type { OrderStatus } from "@/lib/demo-data";
import type { StoredSkuLine } from "@/lib/order-drift-types";
import type { createCostRemember } from "@/lib/order-drift-ficha-accumulate-cost";

export type FichaCurrent = { price: number | null; cost: number | null; shipping: number | null; commissions: number | null };

export function createFichaLists() {
  const priceNumbers: string[] = [], costNumbers: string[] = [], pendingNumbers: string[] = [];
  const cancelNumbers: string[] = [], incidenceNumbers: string[] = [], returnedNumbers: string[] = [];
  const holdLists: Partial<Record<OrderStatus, string[]>> = { pendiente_confirmacion: pendingNumbers, cancelado: cancelNumbers, incidencia: incidenceNumbers, devuelto: returnedNumbers };
  return { priceNumbers, costNumbers, pendingNumbers, cancelNumbers, incidenceNumbers, returnedNumbers, holdLists, storedPrices: new Set<number>() };
}

export function rememberLineCosts(remember: ReturnType<typeof createCostRemember>["remember"], current: FichaCurrent, line: StoredSkuLine) {
  return (
    remember("cost", "el costo", current.cost, line.unitCost) ||
    remember("shipping", "el envío estimado", current.shipping, line.unitShipping) ||
    remember("commissions", "las comisiones estimadas", current.commissions, line.unitCommissions)
  );
}
