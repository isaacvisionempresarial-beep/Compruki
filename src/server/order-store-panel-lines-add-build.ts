import { bogotaNow } from "@/lib/catalog";
import { formatCop } from "@/lib/format";
import { lineName, orderTotal, type StoreOrder } from "@/lib/store-order";
import { newHistoryEventId } from "@/server/order-store-io";
import {
  buildLineFromProduct,
  type AddLineProduct,
} from "@/server/order-store-panel-lines-add-line";

export function buildAddedOrderLine(
  current: StoreOrder,
  product: AddLineProduct,
  input: { variant: string; quantity: number },
  actorName: string,
) {
  const line = buildLineFromProduct(product, input);
  const lines = [...current.lines, line];
  const total = orderTotal(lines);
  const order: StoreOrder = {
    ...current,
    lines,
    total,
    history: [
      {
        id: newHistoryEventId(),
        at: bogotaNow(),
        actorName,
        summary: `Agregó ${lineName(line)}. Copió el precio de la ficha de hoy. El catálogo no cambió. El total guardado quedó en ${formatCop(total)}. No es dinero cobrado. Dropi no está conectado: no se entera desde aquí.`,
      },
      ...current.history,
    ],
  };
  return order;
}
