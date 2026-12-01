import type { StoreOrder } from "@/lib/store-order";
import type { FollowupSuggestion } from "@/server/agent-followup-priority-types";

function scrub(text: string) {
  return text
    .replace(/\bDropi\b/gi, "")
    .replace(/\bOpenAI\b/gi, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function parseOpenAIFollowupPriority(
  raw: string,
  orders: StoreOrder[],
): FollowupSuggestion[] | null {
  try {
    const data = JSON.parse(raw) as { suggestions?: unknown };
    if (!Array.isArray(data.suggestions)) return null;
    const byNumber = new Map(orders.map((order) => [order.number.toUpperCase(), order]));
    const out: FollowupSuggestion[] = [];
    for (const item of data.suggestions) {
      if (!item || typeof item !== "object") continue;
      const row = item as Record<string, unknown>;
      const number = String(row.orderNumber ?? "").trim().toUpperCase();
      const reason = scrub(String(row.reason ?? "")).slice(0, 180);
      const order = byNumber.get(number);
      if (!order || reason.length < 8) continue;
      out.push({
        orderNumber: order.number,
        customerName: order.customerName.trim() || "Sin nombre",
        phone: order.phone,
        reason,
      });
    }
    return out.length > 0 ? out.slice(0, 8) : null;
  } catch {
    return null;
  }
}
