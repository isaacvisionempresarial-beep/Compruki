"use client";

import { useInboxScreenNavigationOpenArrival } from "@/components/panel/use-inbox-screen-navigation-open-arrival";
import { useInboxScreenNavigationQueues } from "@/components/panel/use-inbox-screen-navigation-queues";
import {
  type UseInboxScreenNavigationInput,
} from "@/components/panel/use-inbox-screen-navigation-types";

export type { UseInboxScreenNavigationInput } from "@/components/panel/use-inbox-screen-navigation-types";

export function useInboxScreenNavigation(input: UseInboxScreenNavigationInput) {
  const queues = useInboxScreenNavigationQueues({
    conversations: input.conversations,
    activeId: input.activeId,
    actorUserId: input.actorUserId,
    crmById: input.crmById,
    filterBadges: input.filterBadges,
    filter: input.filter,
    stageFilter: input.stageFilter,
    query: input.query,
    panelQuery: input.panelQuery,
    assignees: input.assignees,
    sendState: input.sendState,
  });

  const openArrival = useInboxScreenNavigationOpenArrival({
    router: queues.router,
    conversations: input.conversations,
    actorUserId: input.actorUserId,
    filter: input.filter,
    setFilter: input.setFilter,
    navIsCrm: queues.navIsCrm,
    replyFilter: queues.replyFilter,
    navQueue: queues.navQueue,
    crmQueue: queues.crmQueue,
    nextReply: queues.nextReply,
    prevReply: queues.prevReply,
    activeId: input.activeId,
    setBundle: input.setBundle,
    setMobilePane: input.setMobilePane,
    setQueueNotice: input.setQueueNotice,
    selectAction: input.selectAction,
    assignAction: input.assignAction,
    openFromNoticeRef: input.openFromNoticeRef,
    unreadTotal: queues.unreadTotal,
  });

  return {
    nowTick: queues.nowTick,
    unreadTotal: queues.unreadTotal,
    filterCounts: queues.filterCounts,
    crmQueue: queues.crmQueue,
    navIsCrm: queues.navIsCrm,
    replyFilter: queues.replyFilter,
    nextReply: queues.nextReply,
    prevReply: queues.prevReply,
    replyQueueForUi: queues.replyQueueForUi,
    visible: queues.visible,
    assigneeName: queues.assigneeName,
    ...openArrival,
  };
}
