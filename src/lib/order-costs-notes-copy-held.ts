import type { OrderStatus } from "@/lib/demo-data";
import { accountHoldNote } from "@/lib/order-costs-notes-summaries";

/** Pedido que sigue fuera de la cuenta: copiar el costo no mueve margen ni utilidad. */
export function heldCostCopyNote(status: OrderStatus, preface: string, mixed: boolean, verb: string) {
  const hold = accountHoldNote(status);
  const body = `${mixed ? "Este" : `${verb}, este`} pedido sigue fuera. ${hold} El margen estimado y la utilidad no se mueven. El precio y el total guardado no cambian.`;
  return `${preface} ${body}`.replace(/ +/g, " ").trim();
}
