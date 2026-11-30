"use client";

import {
  startTransition,
  type Dispatch,
  type MutableRefObject,
  type SetStateAction,
} from "react";
import type { InboxArrivalNotice } from "@/components/panel/use-inbox-arrival";
import {
  contextAfterSwitch,
  isCrmNavFilter,
  isPressureFilter,
  type InboxBundle,
  type InboxFilterId as FilterId,
} from "@/lib/inbox-shared";
import type { InboxConversation } from "@/server/whatsapp-inbox";

type FormAction = (payload: FormData) => void;

/** Apertura de chats, colas CRM/presión y sync de filtro en la URL. */
export function useInboxOpen({
  conversations,
  actorUserId,
  filter,
  setFilter,
  navIsCrm,
  replyFilter,
  navQueue,
  crmQueue,
  nextReply,
  prevReply,
  activeId,
  setBundle,
  setMobilePane,
  setQueueNotice,
  setArrivalNotice,
  selectAction,
  assignAction,
  openFromNoticeRef,
  router,
}: {
  conversations: InboxConversation[];
  actorUserId: string;
  filter: FilterId;
  setFilter: Dispatch<SetStateAction<FilterId>>;
  navIsCrm: boolean;
  replyFilter: FilterId;
  navQueue: InboxConversation[];
  crmQueue: InboxConversation[];
  nextReply: InboxConversation | null | undefined;
  prevReply: InboxConversation | null | undefined;
  activeId: string | null;
  setBundle: Dispatch<SetStateAction<InboxBundle>>;
  setMobilePane: Dispatch<SetStateAction<"list" | "thread">>;
  setQueueNotice: Dispatch<SetStateAction<string | null>>;
  setArrivalNotice: Dispatch<SetStateAction<InboxArrivalNotice | null>>;
  selectAction: FormAction;
  assignAction: FormAction;
  openFromNoticeRef: MutableRefObject<(conversationId: string) => void>;
  router: { replace: (href: string) => void };
}) {
  function navigateInboxFilter(nextFilter: FilterId) {
    setFilter(nextFilter);
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    if (nextFilter === "all") url.searchParams.delete("f");
    else url.searchParams.set("f", nextFilter);
    if (activeId) url.searchParams.set("c", activeId);
    else url.searchParams.delete("c");
    url.searchParams.delete("phone");
    url.searchParams.delete("name");
    const next = `${url.pathname}${url.search}${url.hash}`;
    const current = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (next === current) return;
    // Presión WA: remount RSC para hidratar la cola; resto: solo URL.
    if (isPressureFilter(nextFilter) || isPressureFilter(filter)) {
      router.replace(next);
    } else {
      window.history.replaceState(null, "", next);
    }
  }

  function openConversation(conversationId: string, opts?: { claimIfFree?: boolean }) {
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
  }

  function openReply(conversationId: string) {
    setFilter(navIsCrm ? filter : replyFilter);
    openConversation(conversationId, { claimIfFree: true });
  }

  function openCrmQueue(conversationId: string, preferFilter: FilterId = "crm") {
    setFilter(isCrmNavFilter(preferFilter) ? preferFilter : "crm");
    openConversation(conversationId, { claimIfFree: true });
  }

  openFromNoticeRef.current = (conversationId: string) => {
    setArrivalNotice(null);
    setFilter("awaiting");
    openConversation(conversationId, { claimIfFree: true });
  };

  function openNextReply() {
    if (!nextReply) return;
    openReply(nextReply.id);
  }

  function openPrevReply() {
    if (!prevReply) return;
    openReply(prevReply.id);
  }

  function openNextCrm() {
    const queue = navIsCrm ? navQueue : crmQueue;
    if (!queue.length) return;
    const currentIndex = queue.findIndex((item) => item.id === activeId);
    const next =
      currentIndex < 0 ? queue[0] : queue[(currentIndex + 1) % queue.length];
    if (!next) return;
    openCrmQueue(next.id, navIsCrm ? filter : "crm");
  }

  return {
    navigateInboxFilter,
    openConversation,
    openReply,
    openCrmQueue,
    openNextReply,
    openPrevReply,
    openNextCrm,
  };
}
