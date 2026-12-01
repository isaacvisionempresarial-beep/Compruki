"use client";

import { useInboxScreenNavigationArrival } from "@/components/panel/use-inbox-screen-navigation-arrival";
import { useInboxScreenNavigationOpen } from "@/components/panel/use-inbox-screen-navigation-open";
import type { UseInboxScreenNavigationOpenArrivalInput } from "@/components/panel/use-inbox-screen-navigation-open-arrival-input";

export type { UseInboxScreenNavigationOpenArrivalInput } from "@/components/panel/use-inbox-screen-navigation-open-arrival-input";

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
