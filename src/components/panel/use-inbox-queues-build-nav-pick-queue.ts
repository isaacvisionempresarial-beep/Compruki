"use client";

import { useMemo } from "react";
import { pickNavQueue } from "@/lib/inbox-queues";
import type { UseInboxQueuesBuildNavPickProps } from "@/components/panel/use-inbox-queues-build-nav-pick-props";

export function useInboxQueuesNavQueue({
  filter,
  awaitingQueue,
  urgentQueue,
  templateQueue,
  crmQueue,
  overdueQueue,
  crmHighQueue,
  crmMineQueue,
  crmTodayQueue,
}: UseInboxQueuesBuildNavPickProps) {
  return useMemo(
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
}
