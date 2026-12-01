"use client";

import {
  type Dispatch,
  type MutableRefObject,
  type SetStateAction,
} from "react";
import type { InboxArrivalNotice } from "@/components/panel/use-inbox-arrival";
import {
  isCrmNavFilter,
  type InboxBundle,
  type InboxFilterId as FilterId,
} from "@/lib/inbox-shared";
import type { InboxConversation } from "@/server/whatsapp-inbox";
import { buildOpenConversation } from "@/components/panel/use-inbox-open-conversation-core";

type FormAction = (payload: FormData) => void;

/** Apertura de chats, colas CRM/presión y atajo desde aviso de llegada. */
export function useInboxOpenConversation({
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
}) {
  const openConversation = buildOpenConversation({
    conversations,
    actorUserId,
    setBundle,
    setMobilePane,
    setQueueNotice,
    selectAction,
    assignAction,
  });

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
    openConversation,
    openReply,
    openCrmQueue,
    openNextReply,
    openPrevReply,
    openNextCrm,
  };
}