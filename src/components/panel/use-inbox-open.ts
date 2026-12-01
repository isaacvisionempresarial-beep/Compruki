"use client";

import {
  type Dispatch,
  type MutableRefObject,
  type SetStateAction,
} from "react";
import type { InboxArrivalNotice } from "@/components/panel/use-inbox-arrival";
import { useInboxOpenConversation } from "@/components/panel/use-inbox-open-conversation";
import { useInboxOpenNavigate } from "@/components/panel/use-inbox-open-navigate";
import { type InboxBundle, type InboxFilterId as FilterId } from "@/lib/inbox-shared";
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