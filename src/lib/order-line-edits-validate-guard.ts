import type { OrderStatus } from "@/lib/demo-data";
import { canEditLines } from "@/lib/order-edit-gates";
import type { EditableLine, LineEdit } from "@/lib/order-line-edits-types";

export function lineEditsGuard(order: { status: OrderStatus; lines: EditableLine[] }, drafts: LineEdit[]) {
  if (!canEditLines(order)) return { lines: null, error: "Las cantidades solo se corrigen mientras el pedido está pendiente de confirmación." };
  if (drafts.length === 0) return { lines: null, error: "Para anular el pedido usa Cancelar." };
  if (drafts.length > order.lines.length) return { lines: null, error: "No se pueden agregar productos desde aquí." };
  return null;
}
