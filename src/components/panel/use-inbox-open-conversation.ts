"use client";

import { buildOpenConversation } from "@/components/panel/use-inbox-open-conversation-core";
import { createInboxOpenConversationNav } from "@/components/panel/use-inbox-open-conversation-nav";
import type { UseInboxOpenConversationInput } from "@/components/panel/use-inbox-open-conversation-types";

export type { UseInboxOpenConversationInput } from "@/components/panel/use-inbox-open-conversation-types";

/** Apertura de chats, colas CRM/presión y atajo desde aviso de llegada. */
export function useInboxOpenConversation(input: UseInboxOpenConversationInput) {
  const openConversation = buildOpenConversation({
    conversations: input.conversations,
    actorUserId: input.actorUserId,
    setBundle: input.setBundle,
    setMobilePane: input.setMobilePane,
    setQueueNotice: input.setQueueNotice,
    selectAction: input.selectAction,
    assignAction: input.assignAction,
  });

  return {
    openConversation,
    ...createInboxOpenConversationNav(input, openConversation),
  };
}
