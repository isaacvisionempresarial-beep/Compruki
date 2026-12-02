import type { StoreOrder } from "@/lib/store-order";
import type { FollowupSuggestion } from "@/server/agent-followup-priority-types";
const scrub = (text: string) => text.replace(/\bDropi\b/gi, "").replace(/\bOpenAI\b/gi, "").replace(/\s+/g, " ").trim();
export function followupSuggestionFromItem(item: unknown, byNumber: Map<string, StoreOrder>): FollowupSuggestion | null {
  if (!item || typeof item !== "object") return null;
  const row = item as Record<string, unknown>, reason = scrub(String(row.reason ?? "")).slice(0, 180);
  const order = byNumber.get(String(row.orderNumber ?? "").trim().toUpperCase());
  if (!order || reason.length < 8) return null;
  return { orderNumber: order.number, customerName: order.customerName.trim() || "Sin nombre", phone: order.phone, reason };
}
