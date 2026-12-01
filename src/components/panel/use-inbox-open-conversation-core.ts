"use client";

import { startTransition, type Dispatch, type SetStateAction } from "react";
import { contextAfterSwitch, type InboxBundle } from "@/lib/inbox-shared";
import type { InboxConversation } from "@/server/whatsapp-inbox";

type FormAction = (payload: FormData) => void;

export function buildOpenConversation({
  conversations,
  actorUserId,
  setBundle,
  setMobilePane,
  setQueueNotice,
  selectAction,
  assignAction,
}: {
  conversations: InboxConversation[];
  actorUserId: string;
  setBundle: Dispatch<SetStateAction<InboxBundle>>;
  setMobilePane: Dispatch<SetStateAction<"list" | "thread">>;
  setQueueNotice: Dispatch<SetStateAction<string | null>>;
  selectAction: FormAction;
  assignAction: FormAction;
}) {
  return function openConversation(conversationId: string, opts?: { claimIfFree?: boolean }) {
    const claim =
      Boolean(opts?.claimIfFree) &&
      !conversations.find((row) => row.id === conversationId)?.assignedTo;
    setMobilePane("thread");
    setQueueNotice(null);
    setBundle((prev) => ({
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
    }));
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