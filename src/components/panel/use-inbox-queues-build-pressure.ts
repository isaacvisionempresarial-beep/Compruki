"use client";

import { useMemo } from "react";
import {
  buildAwaitingQueue,
  buildTemplateQueue,
  buildUrgentQueue,
  computeInboxFilterCounts,
} from "@/lib/inbox-queues";
import type { UseInboxQueuesBuildInput } from "@/components/panel/use-inbox-queues-build-types";

export function useInboxQueuesBuildPressure({
  conversations,
  actorUserId,
  crmById,
  filterBadges,
  nowTick,
}: Pick<
  UseInboxQueuesBuildInput,
  "conversations" | "actorUserId" | "crmById" | "filterBadges" | "nowTick"
>) {
  const unreadTotal = useMemo(
    () => conversations.reduce((sum, item) => sum + (item.unreadCount > 0 ? item.unreadCount : 0), 0),
    [conversations],
  );

  const filterCounts = useMemo(
    () => computeInboxFilterCounts(conversations, actorUserId, crmById, filterBadges),
    [conversations, actorUserId, crmById, filterBadges],
  );

  const busyQueue =
    filterCounts.awaiting > 0 ||
    unreadTotal > 0 ||
    filterCounts.crm > 0 ||
    filterCounts.overdue > 0;

  const awaitingQueue = useMemo(() => buildAwaitingQueue(conversations), [conversations]);
  const urgentQueue = useMemo(() => buildUrgentQueue(awaitingQueue, nowTick), [awaitingQueue, nowTick]);
  const templateQueue = useMemo(() => buildTemplateQueue(awaitingQueue, nowTick), [awaitingQueue, nowTick]);

  return {
    unreadTotal,
    filterCounts,
    busyQueue,
    awaitingQueue,
    urgentQueue,
    templateQueue,
  };
}
