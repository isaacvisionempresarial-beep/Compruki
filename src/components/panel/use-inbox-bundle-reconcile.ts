"use client";

import {
  startTransition,
  useEffect,
  type Dispatch,
  type MutableRefObject,
  type SetStateAction,
} from "react";
import type { InboxBundle } from "@/lib/inbox-shared";
import type { PhoneFollowupChip, PhoneOrderChip } from "@/lib/crm-contacts";
import type { InboxConversation, InboxMessage } from "@/server/whatsapp-inbox";

type SelectAction = (payload: FormData) => void;

/** Reconcilia props de servidor + repoll del hilo activo si cambió el preview. */
export function useInboxBundleReconcile({
  setBundle,
  initialConversations,
  initialMessages,
  initialActiveId,
  initialActiveOrders,
  initialActiveOrderExtra,
  initialActiveFollowup,
  initialActiveFollowups,
  initialCrmById,
  activeId,
  selectAction,
  activeStampRef,
  prevActiveForStampRef,
}: {
  setBundle: Dispatch<SetStateAction<InboxBundle>>;
  initialConversations: InboxConversation[];
  initialMessages: InboxMessage[];
  initialActiveId: string | null;
  initialActiveOrders: PhoneOrderChip[];
  initialActiveOrderExtra: number;
  initialActiveFollowup: PhoneFollowupChip | null;
  initialActiveFollowups: PhoneFollowupChip[];
  initialCrmById: Record<string, PhoneFollowupChip>;
  activeId: string | null;
  selectAction: SelectAction;
  activeStampRef: MutableRefObject<string>;
  prevActiveForStampRef: MutableRefObject<string | null>;
}) {
  useEffect(() => {
    setBundle((prev) => {
      const nextActive = prev.activeId || initialActiveId;
      const serverHasActive =
        Boolean(nextActive) &&
        (nextActive === initialActiveId ||
          initialConversations.some((item) => item.id === nextActive));
      const useServerThread = Boolean(serverHasActive && nextActive === initialActiveId);
      const keepLocal = !useServerThread && prev.activeId === nextActive;
      return {
        conversations: initialConversations,
        activeId: nextActive,
        messages: useServerThread ? initialMessages : keepLocal ? prev.messages : initialMessages,
        activeOrders: useServerThread ? initialActiveOrders : keepLocal ? prev.activeOrders : initialActiveOrders,
        activeOrderExtra: useServerThread
          ? initialActiveOrderExtra
          : keepLocal
            ? prev.activeOrderExtra
            : initialActiveOrderExtra,
        activeFollowup: useServerThread
          ? initialActiveFollowup
          : keepLocal
            ? prev.activeFollowup
            : initialActiveFollowup,
        activeFollowups: useServerThread
          ? initialActiveFollowups.length > 0
            ? initialActiveFollowups
            : initialActiveFollowup
              ? [initialActiveFollowup]
              : []
          : keepLocal
            ? prev.activeFollowups
            : initialActiveFollowups.length > 0
              ? initialActiveFollowups
              : initialActiveFollowup
                ? [initialActiveFollowup]
                : [],
        crmById: initialCrmById,
        ordersForId: useServerThread ? initialActiveId : keepLocal ? prev.ordersForId : initialActiveId,
      };
    });
  }, [
    initialConversations,
    initialMessages,
    initialActiveId,
    initialActiveOrders,
    initialActiveOrderExtra,
    initialActiveFollowup,
    initialActiveFollowups,
    initialCrmById,
    setBundle,
  ]);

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