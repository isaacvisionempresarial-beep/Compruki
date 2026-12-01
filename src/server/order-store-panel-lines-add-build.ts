import { bogotaNow } from "@/lib/catalog";
import { formatCop } from "@/lib/format";
import { lineName, orderTotal, type StoreOrder } from "@/lib/store-order";
import { newHistoryEventId } from "@/server/order-store-io";

export function buildAddedOrderLine(
  current: StoreOrder,
  product: {
    sku: string;
    title: string;
    price: number;
    cost: number;
    shipping: number;
    commissions: number;
    sizeKind?: "talla" | "tamano";
  },
  input: { variant: string; quantity: number },
  actorName: string,
) {
  const variant = input.variant.trim();
  const line = {
    sku: product.sku,
    title: product.title,
    unitPrice: product.price,
    unitCost: product.cost,
    unitShipping: product.shipping,
    unitCommissions: product.commissions,
    quantity: input.quantity,
    ...(variant ? { variant, ...(product.sizeKind ? { sizeKind: product.sizeKind } : {}) } : {}),
  };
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
