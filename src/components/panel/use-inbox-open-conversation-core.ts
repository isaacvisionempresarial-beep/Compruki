"use client";

import { switchConversationBundle } from "@/components/panel/use-inbox-open-conversation-core-switch";
import { submitOpenConversation } from "@/components/panel/use-inbox-open-conversation-core-submit";
import type { BuildOpenConversationProps } from "@/components/panel/use-inbox-open-conversation-core-props";

export function buildOpenConversation({ conversations, actorUserId, setBundle, setMobilePane, setQueueNotice, selectAction, assignAction }: BuildOpenConversationProps) {
  return function openConversation(conversationId: string, opts?: { claimIfFree?: boolean }) {
    const claim = Boolean(opts?.claimIfFree) && !conversations.find((row) => row.id === conversationId)?.assignedTo;
    setMobilePane("thread");
    setQueueNotice(null);
    setBundle((prev) => switchConversationBundle(prev, conversationId, claim, actorUserId));
    submitOpenConversation(conversationId, claim, actorUserId, selectAction, assignAction);
  };
}
