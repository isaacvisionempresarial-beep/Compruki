"use client";

import { useInboxOpenConversation } from "@/components/panel/use-inbox-open-conversation";
import { useInboxOpenNavigate } from "@/components/panel/use-inbox-open-navigate";
import type { UseInboxOpenProps } from "@/components/panel/use-inbox-open-props";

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
}: UseInboxOpenProps) {
  const { navigateInboxFilter } = useInboxOpenNavigate({ filter, setFilter, activeId, router });
  const conversationOpen = useInboxOpenConversation({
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
  });

  return {
    navigateInboxFilter,
    ...conversationOpen,
  };
}
