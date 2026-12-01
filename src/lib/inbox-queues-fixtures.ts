import type { InboxConversation } from "@/server/whatsapp-inbox";

export function row(partial: Partial<InboxConversation> & Pick<InboxConversation, "id">): InboxConversation {
  return {
    phone: "573001112233",
    contactName: "Ana",
    status: "open",
    assignedTo: null,
    unreadCount: 0,
    lastMessageAt: "2026-01-01T12:00:00.000Z",
    lastMessagePreview: "hola",
    lastDirection: "inbound",
    pipelineStage: "nuevo",
    botQueue: false,
    ...partial,
  } as InboxConversation;
}
