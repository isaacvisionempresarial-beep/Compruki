"use client";

import { useRouter } from "next/navigation";
import { useInboxAssigneeName } from "@/components/panel/use-inbox-assignee-name";
import { useInboxQueues } from "@/components/panel/use-inbox-queues";
import { useInboxNowTick, useInboxPollRefresh } from "@/components/panel/use-inbox-refresh";
import { useInboxUrlSync } from "@/components/panel/use-inbox-url-sync";
import { inboxScreenNavigationQueuesResult } from "@/components/panel/use-inbox-screen-navigation-queues-result";
import { type UseInboxScreenNavigationQueuesInput } from "@/components/panel/use-inbox-screen-navigation-queues-types";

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
  const queues = useInboxQueues({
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
  useInboxPollRefresh({ router, sendState, busyQueue: queues.busyQueue });
  useInboxUrlSync(activeId, filter);
  const assigneeName = useInboxAssigneeName(assignees);
  return inboxScreenNavigationQueuesResult(router, nowTick, queues, assigneeName);
}
