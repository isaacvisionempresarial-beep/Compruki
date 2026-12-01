import type { StoreOrder } from "@/lib/store-order";
import type { FollowupPriority, FollowupSuggestion } from "@/server/agent-followup-priority-types";
import { followupReason } from "@/server/agent-followup-priority-template-reason";
export { parseOpenAIFollowupPriority } from "@/server/agent-followup-priority-parse";
function candidates(orders: StoreOrder[]): FollowupSuggestion[] {
  const out: FollowupSuggestion[] = [];
  for (const order of orders) {
    if (["cancelado", "devuelto"].includes(order.status)) continue;
    const reason = followupReason(order);
    if (!reason) continue;
    out.push({ orderNumber: order.number, customerName: order.customerName.trim() || "Sin nombre", phone: order.phone, reason });
  }
  return out.slice(0, 8);
}
/** Plantilla local sin modelo. */
export function buildFollowupPriorityTemplate(orders: StoreOrder[]): FollowupPriority {
  return { suggestions: candidates(orders), via: "plantilla", costEstimateCop: 0 };
}
