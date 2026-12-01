"use client";

import { startTransition, useEffect, type MutableRefObject } from "react";
import type { InboxConversation } from "@/server/whatsapp-inbox";

type SelectAction = (payload: FormData) => void;

export function useInboxBundleReconcileRepoll({
  initialConversations,
  activeId,
  selectAction,
  activeStampRef,
  prevActiveForStampRef,
}: {
  initialConversations: InboxConversation[];
  activeId: string | null;
  selectAction: SelectAction;
  activeStampRef: MutableRefObject<string>;
  prevActiveForStampRef: MutableRefObject<string | null>;
}) {
  useEffect(() => {
    const currentId = activeId;
    if (!currentId) return;
    if (prevActiveForStampRef.current !== currentId) {
      prevActiveForStampRef.current = currentId;
      activeStampRef.current = "";
    }
    const row = initialConversations.find((item) => item.id === currentId);
    if (!row) return;
    const stamp = `${row.id}|${row.lastMessageAt}|${row.lastMessagePreview}|${row.unreadCount}`;
    if (!activeStampRef.current) {
      activeStampRef.current = stamp;
      return;
    }
    if (stamp === activeStampRef.current) return;
    activeStampRef.current = stamp;
    const fd = new FormData();
    fd.set("conversationId", currentId);
    startTransition(() => {
      selectAction(fd);
    });
  }, [initialConversations, activeId, selectAction, activeStampRef, prevActiveForStampRef]);
}