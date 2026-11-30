import { orderCostCopyNote, type CostGuide } from "@/lib/order-costs";
import type { AttentionOrder } from "@/lib/order-attention-types";

export function attentionCostAside<T extends AttentionOrder>(
  note: string,
  order: T,
  guides: CostGuide[],
  canManageOrderMoney = true,
) {
  const copy = orderCostCopyNote(order, guides);
  if (!copy || note.includes(copy)) return "";
  const who = canManageOrderMoney
    ? "El botón del pedido lo copia. Esta lista no lo guarda."
    : "Lo copia el propietario. Esta lista no lo guarda.";
  return `Ese costo no es el siguiente paso. ${copy} ${who}`;
}