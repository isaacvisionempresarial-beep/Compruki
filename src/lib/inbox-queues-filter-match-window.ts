import { formatWindowLeft } from "@/lib/format";
import type { InboxFilterId } from "@/lib/inbox-shared";
import type { InboxConversation } from "@/server/whatsapp-inbox";

export function conversationPassesWindowFilters(
  item: InboxConversation,
  filter: InboxFilterId,
  now: number,
) {
  if (filter === "awaiting" && item.lastDirection !== "inbound") return false;
  if (filter === "urgent") {
    if (item.lastDirection !== "inbound" || item.status === "closed") return false;
    const left = item.lastMessageAt ? formatWindowLeft(item.lastMessageAt, now) : null;
    if (!left?.urgent || left.leftMs <= 0) return false;
  }
  if (filter === "template") {
    if (item.lastDirection !== "inbound" || item.status === "closed") return false;
    const left = item.lastMessageAt ? formatWindowLeft(item.lastMessageAt, now) : null;
    if (!left || left.leftMs > 0) return false;
  }
  if (filter === "bot" && (item.status === "closed" || !item.botQueue)) return false;
  return true;
}
