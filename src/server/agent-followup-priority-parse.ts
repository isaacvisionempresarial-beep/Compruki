import type { StoreOrder } from "@/lib/store-order";
import type { FollowupSuggestion } from "@/server/agent-followup-priority-types";
import { followupSuggestionFromItem } from "@/server/agent-followup-priority-parse-row";
export function parseOpenAIFollowupPriority(raw: string, orders: StoreOrder[]): FollowupSuggestion[] | null {
  try {
    const data = JSON.parse(raw) as { suggestions?: unknown };
    if (!Array.isArray(data.suggestions)) return null;
    const byNumber = new Map(orders.map((order) => [order.number.toUpperCase(), order]));
    const out = data.suggestions.map((item) => followupSuggestionFromItem(item, byNumber)).filter((row): row is FollowupSuggestion => row !== null);
    return out.length > 0 ? out.slice(0, 8) : null;
  } catch { return null; }
}
