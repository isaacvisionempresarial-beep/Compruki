import type { StoreOrder } from "@/lib/store-order";
import type { FollowupPriority, FollowupSuggestion } from "@/server/agent-followup-priority-types";
import { followupReason } from "@/server/agent-followup-priority-template-reason";
export { parseOpenAIFollowupPriority } from "@/server/agent-followup-priority-parse";
const candidates = (orders: StoreOrder[]): FollowupSuggestion[] => orders
  .filter((order) => !["cancelado", "devuelto"].includes(order.status))
  .flatMap((order) => { const reason = followupReason(order); return reason ? [{ orderNumber: order.number, customerName: order.customerName.trim() || "Sin nombre", phone: order.phone, reason }] : []; })
  .slice(0, 8);
/** Plantilla local sin modelo. */
export function buildFollowupPriorityTemplate(orders: StoreOrder[]): FollowupPriority {
  return { suggestions: candidates(orders), via: "plantilla", costEstimateCop: 0 };
}
