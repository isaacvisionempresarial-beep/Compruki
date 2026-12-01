"use client";

import { useInboxOpen } from "@/components/panel/use-inbox-open";
import type { UseInboxScreenNavigationOpenInput } from "@/components/panel/use-inbox-screen-navigation-open-props";

export type { UseInboxScreenNavigationOpenInput } from "@/components/panel/use-inbox-screen-navigation-open-props";

export function useInboxScreenNavigationOpen(input: UseInboxScreenNavigationOpenInput) {
  return useInboxOpen({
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
    setArrivalNotice: input.setArrivalNotice,
    selectAction: input.selectAction,
    assignAction: input.assignAction,
    openFromNoticeRef: input.openFromNoticeRef,
    router: input.router,
  });
}