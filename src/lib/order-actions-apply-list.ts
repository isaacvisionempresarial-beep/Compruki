import { ORDER_ACTION_SPECS, type ActionOrder, type ActionSpec, type OrderAction } from "@/lib/order-actions-specs";
import { actionAllowed } from "@/lib/order-actions-apply-allowed";

export function listOrderActions(order: ActionOrder, opts?: { blockConfirm?: boolean }): Array<{ id: OrderAction; label: string; tone: ActionSpec["tone"] }> {
  return ORDER_ACTION_SPECS.filter((action) => {
    if (action.id === "confirmar" && opts?.blockConfirm) return false;
    return actionAllowed(order, action.id);
  }).map((action) => ({ id: action.id, label: action.label, tone: action.tone }));
}
