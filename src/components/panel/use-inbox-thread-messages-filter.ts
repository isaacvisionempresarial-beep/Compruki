import { inboxMediaLabel } from "@/lib/inbox-quick-replies";
import type { InboxMessage } from "@/server/whatsapp-inbox";

export function filterInboxThreadMessages(
  messages: InboxMessage[],
  showFailed: boolean,
  failedCount: number,
  threadQuery: string,
) {
  const base =
    showFailed || failedCount === 0
      ? messages
      : messages.filter(
          (msg) => !(msg.direction === "outbound" && msg.deliveryStatus === "failed"),
        );
  const q = threadQuery.trim().toLowerCase();
  if (!q) return base;
  return base.filter((msg) => {
    const media = inboxMediaLabel(msg.messageType)?.toLowerCase() || "";
    return msg.body.toLowerCase().includes(q) || media.includes(q);
  });
}
