import { bogotaNow, sizeChoiceLabel } from "@/lib/catalog";
import type { OrderLine, StoreOrder } from "@/lib/store-order";
import { newHistoryEventId } from "@/server/order-store-io";

export function buildCustomerSizeApplyResult(
  current: StoreOrder,
  lines: OrderLine[],
  changes: Array<{ line: OrderLine; hadChoice: boolean }>,
) {
  if (changes.length === 0) return { error: null, order: current, saved: false as const, lines };

  const only = changes.length === 1 ? changes[0] : null;
  const lead = only
    ? `${only.hadChoice ? "Cambió" : "Eligió"} ${only.line.sizeKind === "tamano" ? "el tamaño" : "la talla"} de ${only.line.title}: quedó ${sizeChoiceLabel(only.line.sizeKind, only.line.variant ?? "")}.`
    : "Actualizó las tallas o tamaños del pedido.";

  return {
    error: null,
    saved: true as const,
    lines,
    order: {
      ...current,
      lines,
      history: [
        {
          id: newHistoryEventId(),
          at: bogotaNow(),
          actorName: current.customerName,
          summary: `${lead} El total guardado no cambió. El precio de la línea tampoco. Nadie cobra en la tienda. El catálogo no cambió.`,
        },
        ...current.history,
      ],
    },
  };
}
