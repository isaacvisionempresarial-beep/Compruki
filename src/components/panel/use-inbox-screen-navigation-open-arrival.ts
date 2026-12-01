"use client";

import { useInboxScreenNavigationArrival } from "@/components/panel/use-inbox-screen-navigation-arrival";
import { useInboxScreenNavigationOpen } from "@/components/panel/use-inbox-screen-navigation-open";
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

export function useInboxScreenNavigationOpenArrival(input: UseInboxScreenNavigationOpenArrivalInput) {
  const arrival = useInboxScreenNavigationArrival({
    unreadTotal: input.unreadTotal,
    conversations: input.conversations,
    openFromNoticeRef: input.openFromNoticeRef,
  });

  const open = useInboxScreenNavigationOpen({
    router: input.router,
    conversations: input.conversations,
    actorUserId: input.actorUserId,
    filter: input.filter,
    setFilter: input.setFilter,
    navIsCrm: input.navIsCrm,
    replyFilter: input.replyFilter,
    navQueue: input.navQueue,
    crmQueue: input.crmQueue,
    nextReply: input.nextReply,
    prevReply: input.prevReply,
    activeId: input.activeId,
    setBundle: input.setBundle,
    setMobilePane: input.setMobilePane,
    setQueueNotice: input.setQueueNotice,
    setArrivalNotice: arrival.setArrivalNotice,
    selectAction: input.selectAction,
    assignAction: input.assignAction,
    openFromNoticeRef: input.openFromNoticeRef,
  });

  return { ...arrival, ...open };
}