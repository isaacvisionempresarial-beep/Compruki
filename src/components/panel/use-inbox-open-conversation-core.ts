"use client";

import { startTransition } from "react";
import { switchConversationBundle } from "@/components/panel/use-inbox-open-conversation-core-switch";
import type { BuildOpenConversationProps } from "@/components/panel/use-inbox-open-conversation-core-props";

export function buildOpenConversation({
  conversations,
  actorUserId,
  setBundle,
  setMobilePane,
  setQueueNotice,
  selectAction,
  assignAction,
}: BuildOpenConversationProps) {
  return function openConversation(conversationId: string, opts?: { claimIfFree?: boolean }) {
    const claim =
      Boolean(opts?.claimIfFree) &&
      !conversations.find((row) => row.id === conversationId)?.assignedTo;
    setMobilePane("thread");
    setQueueNotice(null);
    setBundle((prev) => switchConversationBundle(prev, conversationId, claim, actorUserId));
    startTransition(() => {
      const selectFd = new FormData();
      selectFd.set("conversationId", conversationId);
      selectAction(selectFd);
      if (!claim) return;
      const assignFd = new FormData();
      assignFd.set("conversationId", conversationId);
      assignFd.set("assignedTo", actorUserId);
      assignAction(assignFd);
    });
  };
}
