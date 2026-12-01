"use client";

import { isCrmNavFilter, type InboxFilterId as FilterId } from "@/lib/inbox-shared";
import type { InboxConversation } from "@/server/whatsapp-inbox";
import type { UseInboxOpenConversationInput } from "@/components/panel/use-inbox-open-conversation-types";

type OpenConversation = (
  conversationId: string,
  opts?: { claimIfFree?: boolean },
) => void;

export function createInboxOpenConversationNav(
  input: UseInboxOpenConversationInput,
  openConversation: OpenConversation,
) {
  const {
    filter,
    setFilter,
    navIsCrm,
    replyFilter,
    navQueue,
    crmQueue,
    nextReply,
    prevReply,
    activeId,
    setArrivalNotice,
    openFromNoticeRef,
  } = input;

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
    const currentIndex = queue.findIndex((item: InboxConversation) => item.id === activeId);
    const next =
      currentIndex < 0 ? queue[0] : queue[(currentIndex + 1) % queue.length];
    if (!next) return;
    openCrmQueue(next.id, navIsCrm ? filter : "crm");
  }

  return {
    openReply,
    openCrmQueue,
    openNextReply,
    openPrevReply,
    openNextCrm,
  };
}
