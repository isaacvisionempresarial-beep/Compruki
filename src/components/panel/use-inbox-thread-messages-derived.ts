import type { InboxMessage } from "@/server/whatsapp-inbox";

export function inboxThreadMessagesFailedCount(messages: InboxMessage[]) {
  return messages.filter((msg) => msg.direction === "outbound" && msg.deliveryStatus === "failed").length;
}

export function syncInboxThreadScroll(
  el: HTMLDivElement | null,
  threadQuery: string,
) {
  if (!el) return;
  if (threadQuery.trim()) {
    el.scrollTop = 0;
    return;
  }
  el.scrollTop = el.scrollHeight;
}