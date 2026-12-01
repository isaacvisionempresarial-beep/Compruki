"use client";

import type { UseInboxOpenConversationInput } from "@/components/panel/use-inbox-open-conversation-types";
import {
  createOpenCrmQueue,
  createOpenNextCrm,
} from "@/components/panel/use-inbox-open-conversation-nav-crm";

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

  const openCrmQueue = createOpenCrmQueue(setFilter, openConversation);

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

  const openNextCrm = createOpenNextCrm({
    navIsCrm,
    navQueue,
    crmQueue,
    activeId,
    filter,
    openCrmQueue,
  });

  return { openReply, openCrmQueue, openNextReply, openPrevReply, openNextCrm };
}
