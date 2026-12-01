import { contextAfterSwitch, type InboxBundle } from "@/lib/inbox-shared";

export function switchConversationBundle(
  prev: InboxBundle,
  conversationId: string,
  claim: boolean,
  actorUserId: string,
): InboxBundle {
  return {
    ...prev,
    ...contextAfterSwitch(prev, conversationId),
    activeId: conversationId,
    messages: prev.activeId === conversationId ? prev.messages : [],
    conversations: prev.conversations.map((row) =>
      row.id === conversationId
        ? {
            ...row,
            unreadCount: 0,
            ...(claim ? { assignedTo: actorUserId } : {}),
          }
        : row,
    ),
  };
}
