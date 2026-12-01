"use client";

import { useInboxArrival } from "@/components/panel/use-inbox-arrival";
import { useInboxOpen } from "@/components/panel/use-inbox-open";
import type { InboxConversation } from "@/server/whatsapp-inbox";
import {
  type InboxBundle,
  type InboxFilterId as FilterId,
} from "@/lib/inbox-shared";
import type { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import type { Dispatch, MutableRefObject, SetStateAction } from "react";
export type UseInboxScreenNavigationOpenArrivalInput = {
  router: AppRouterInstance;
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
  selectAction: (formData: FormData) => void;
  assignAction: (formData: FormData) => void;
  openFromNoticeRef: MutableRefObject<(conversationId: string) => void>;
  unreadTotal: number;
};

export function useInboxScreenNavigationOpenArrival({
  router,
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
  selectAction,
  assignAction,
  openFromNoticeRef,
  unreadTotal,
}: UseInboxScreenNavigationOpenArrivalInput) {
  const {
    arrivalNotice,
    setArrivalNotice,
    notifyOffer,
    setNotifyOffer,
    chimeMuted,
    setChimeMuted,
  } = useInboxArrival({
    unreadTotal,
    conversations,
    openFromNoticeRef,
  });

  const {
    navigateInboxFilter,
    openConversation,
    openCrmQueue,
    openNextReply,
    openPrevReply,
    openNextCrm,
  } = useInboxOpen({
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
  });

  return {
    arrivalNotice,
    setArrivalNotice,
    notifyOffer,
    setNotifyOffer,
    chimeMuted,
    setChimeMuted,
    navigateInboxFilter,
    openConversation,
    openCrmQueue,
    openNextReply,
    openPrevReply,
    openNextCrm,
  };
}