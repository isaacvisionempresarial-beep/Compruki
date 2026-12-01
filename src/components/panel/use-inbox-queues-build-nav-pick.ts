"use client";

import { useMemo } from "react";
import { pickAdjacentInQueue, pickNavQueue } from "@/lib/inbox-queues";
import type { UseInboxQueuesBuildNavPickProps } from "@/components/panel/use-inbox-queues-build-nav-pick-props";

export function useInboxQueuesBuildNavPick({
  filter,
  activeId,
  awaitingQueue,
  urgentQueue,
  templateQueue,
  crmQueue,
  overdueQueue,
  crmHighQueue,
  crmMineQueue,
  crmTodayQueue,
}: UseInboxQueuesBuildNavPickProps) {
  const { navIsCrm, replyFilter, navQueue } = useMemo(
    () =>
      pickNavQueue(filter, {
        awaitingQueue,
        urgentQueue,
        templateQueue,
        crmQueue,
        overdueQueue,
        crmHighQueue,
        crmMineQueue,
        crmTodayQueue,
      }),
    [
      filter,
      awaitingQueue,
      urgentQueue,
      templateQueue,
      crmQueue,
      overdueQueue,
      crmHighQueue,
      crmMineQueue,
      crmTodayQueue,
    ],
  );
  const { next: nextReply, prev: prevReply } = useMemo(
    () => pickAdjacentInQueue(navQueue, activeId),
    [navQueue, activeId],
  );

  return { navIsCrm, replyFilter, navQueue, nextReply, prevReply };
}