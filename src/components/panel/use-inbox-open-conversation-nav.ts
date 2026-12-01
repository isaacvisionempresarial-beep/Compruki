"use client";

import type { UseInboxOpenConversationInput } from "@/components/panel/use-inbox-open-conversation-types";
import {
  createOpenCrmQueue,
  createOpenNextCrm,
} from "@/components/panel/use-inbox-open-conversation-nav-crm";
import { createInboxOpenReplyHelpers } from "@/components/panel/use-inbox-open-conversation-nav-reply";

type OpenConversation = (
  conversationId: string,
  opts?: { claimIfFree?: boolean },
) => void;

export function createInboxOpenConversationNav(
  input: UseInboxOpenConversationInput,
  openConversation: OpenConversation,
) {
  const {
    setFilter,
    navIsCrm,
    navQueue,
    crmQueue,
    activeId,
    setArrivalNotice,
    openFromNoticeRef,
    filter,
  } = input;

  const { openReply, openNextReply, openPrevReply } = createInboxOpenReplyHelpers(input, openConversation);
  const openCrmQueue = createOpenCrmQueue(setFilter, openConversation);

  openFromNoticeRef.current = (conversationId: string) => {
    setArrivalNotice(null);
    setFilter("awaiting");
    openConversation(conversationId, { claimIfFree: true });
  };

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
