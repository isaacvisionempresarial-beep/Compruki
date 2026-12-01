"use client";

import { useRouter } from "next/navigation";
import { useInboxAssigneeName } from "@/components/panel/use-inbox-assignee-name";
import { useInboxQueues } from "@/components/panel/use-inbox-queues";
import { useInboxNowTick, useInboxPollRefresh } from "@/components/panel/use-inbox-refresh";
import { useInboxUrlSync } from "@/components/panel/use-inbox-url-sync";
import {
  type UseInboxScreenNavigationQueuesInput,
} from "@/components/panel/use-inbox-screen-navigation-queues-types";

export type { UseInboxScreenNavigationQueuesInput } from "@/components/panel/use-inbox-screen-navigation-queues-types";

export function useInboxScreenNavigationQueues({
  conversations,
  activeId,
  actorUserId,
  crmById,
  filterBadges = null,
  filter,
  stageFilter,
  query,
  panelQuery,
  assignees,
  sendState,
}: UseInboxScreenNavigationQueuesInput) {
  const router = useRouter();
  const nowTick = useInboxNowTick();

  const {
    unreadTotal,
    filterCounts,
    busyQueue,
    crmQueue,
    navIsCrm,
    replyFilter,
    navQueue,
    nextReply,
    prevReply,
    replyQueueForUi,
    visible,
  } = useInboxQueues({
    conversations,
    actorUserId,
    crmById,
    filterBadges,
    filter,
    stageFilter,
    query,
    panelQuery,
    nowTick,
    activeId,
  });

  useInboxPollRefresh({ router, sendState, busyQueue });
  useInboxUrlSync(activeId, filter);
  const assigneeName = useInboxAssigneeName(assignees);

  return {
    router,
    nowTick,
    unreadTotal,
    filterCounts,
    crmQueue,
    navIsCrm,
    replyFilter,
    navQueue,
    nextReply,
    prevReply,
    replyQueueForUi,
    visible,
    assigneeName,
  };
}
