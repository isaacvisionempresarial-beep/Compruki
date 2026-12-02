import type { OrderStatus } from "@/lib/demo-data";
import { skuCostScope } from "@/lib/order-costs";
import type { DriftLine, PriceGuide } from "@/lib/order-drift-types";
import { priceDriftNote } from "@/lib/order-drift-price-note";
import { priceDrift } from "@/lib/order-drift-price-list";
export { storedSkuLines } from "@/lib/order-drift-price-stored";
export { priceDriftNote, priceDrift };
export function orderPriceStayNote(order: { status: OrderStatus; lines: DriftLine[] }, guides: PriceGuide[]) {
  const note = priceDriftNote(priceDrift(order, guides));
  if (!note) return "";
  const scope = skuCostScope(order.status);
  const tail = scope === "fuera" ? " Este pedido sigue fuera: el margen estimado y la utilidad no lo usan." : scope === "cuentan" ? " Este pedido ya cuenta: el margen estimado y la utilidad siguen con el precio guardado." : "";
  return `${note} No hay botón para reescribir ese precio.${tail}`;
}
