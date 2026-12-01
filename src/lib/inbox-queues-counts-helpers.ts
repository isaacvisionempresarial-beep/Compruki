import type { InboxConversation } from "@/server/whatsapp-inbox";

export function inboxCountRow(
  partial: Partial<InboxConversation> & Pick<InboxConversation, "id">,
): InboxConversation {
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

export const SERVER_BADGES = {
  mine: 0,
  unassigned: 0,
  unread: 9,
  awaiting: 5,
  urgent: 0,
  template: 0,
  bot: 0,
  crm: 0,
  overdue: 0,
  crmhigh: 0,
  crmmine: 0,
  crmtoday: 0,
};
