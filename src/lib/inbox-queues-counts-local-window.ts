import { formatWindowLeft } from "@/lib/format";
import type { InboxConversation } from "@/server/whatsapp-inbox";

export function tallyWindowFilterCounts(conversations: InboxConversation[], now: number) {
  let awaiting = 0;
  let urgent = 0;
  let template = 0;
  for (const item of conversations) {
    if (item.lastDirection === "inbound" && item.status !== "closed") {
      awaiting += 1;
      const left = item.lastMessageAt ? formatWindowLeft(item.lastMessageAt, now) : null;
      if (left && left.leftMs <= 0) template += 1;
      else if (left?.urgent && left.leftMs > 0) urgent += 1;
    }
  }
  return { awaiting, urgent, template };
}
