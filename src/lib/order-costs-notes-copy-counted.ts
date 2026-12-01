import type { CostLine, CostOrder } from "@/lib/order-costs-types";
import { costShiftPhrase, orderMargin, orderRealizedMargin } from "@/lib/order-costs-margin";

export function countedCopyNote(order: CostOrder, lines: CostLine[], preface: string, mixed: boolean, verb: string) {
  const next = { ...order, lines };
  const after = orderMargin(next);
  const parts: string[] = [];
  if (preface) parts.push(preface);
  if (after !== null) {
    const lead = mixed ? "El" : `${verb}, el`;
    parts.push(`${lead} margen estimado de este pedido ${costShiftPhrase(orderMargin(order), after)}. Este pedido ya cuenta. No es dinero cobrado. El total guardado no cambia.`);
  }
  if (order.status === "entregado" && order.collected) {
    const profit = orderRealizedMargin(next);
    if (profit !== null) {
      parts.push(`La utilidad realizada ${costShiftPhrase(orderRealizedMargin(order), profit)}, con el flete y el recaudo ya anotados. No es un cobro nuevo. El total guardado no cambia.`);
    }
  }
  return parts.join(" ").replace(/ +/g, " ").trim();
}
