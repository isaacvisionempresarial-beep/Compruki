import type { InboxMessage } from "@/server/whatsapp-inbox";

export function msg(partial: Partial<InboxMessage> & Pick<InboxMessage, "body" | "direction">): InboxMessage {
  return {
    id: partial.id ?? "1",
    waMessageId: partial.waMessageId ?? "wamid.1",
    direction: partial.direction,
    body: partial.body,
    messageType: partial.messageType ?? "text",
    deliveryStatus: partial.deliveryStatus ?? "received",
    deliveryDetail: partial.deliveryDetail ?? "",
    mediaId: partial.mediaId ?? "",
    createdBy: partial.createdBy ?? "",
    createdAt: partial.createdAt ?? "2026-11-28T12:00:00.000Z",
  };
}
