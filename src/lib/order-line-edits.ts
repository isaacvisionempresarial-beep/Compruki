/** Edición de líneas y notas internas / Dropi. */
import type { OrderStatus } from "@/lib/demo-data";
import { listOrderActions } from "@/lib/order-actions";
import { confirmSizeError, type SizeGuide } from "@/lib/order-size";
import type { EditableLine } from "@/lib/order-line-edits-types";

export type { EditableLine, LineEdit, SizeCatalog } from "@/lib/order-line-edits-types";
export { validateInternalNote, validateLineEdits, validateProviderRef } from "@/lib/order-line-edits-validate";

export function samePhoneMatches<T extends { id: string; phone: string; number: string }>(
  order: { id: string; phone: string },
  orders: T[],
) {
  return orders
    .filter((item) => item.id !== order.id && item.phone === order.phone)
    .sort((a, b) => b.number.localeCompare(a.number, "es"));
}

export function actionsFor(
  order: { status: OrderStatus; collected: boolean; providerRef?: string; customerReason?: string; lines: EditableLine[] },
  guides: SizeGuide[] = [],
) {
  return listOrderActions(order, { blockConfirm: Boolean(confirmSizeError(order, guides)) });
}