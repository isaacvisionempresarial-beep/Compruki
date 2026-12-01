import { formatWindowLeft } from "@/lib/format";
import type { InboxConversation } from "@/server/whatsapp-inbox";

export function inboxAsideListItemDerived(item: InboxConversation, nowTick: number) {
  const awaiting = item.lastDirection === "inbound" && item.status !== "closed";
  const windowLeft =
    awaiting && item.lastMessageAt ? formatWindowLeft(item.lastMessageAt, nowTick) : null;
  return { awaiting, windowLeft };
}