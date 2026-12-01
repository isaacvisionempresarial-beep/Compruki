"use client";

import { useInboxQueuesBuildNavCrm } from "@/components/panel/use-inbox-queues-build-nav-crm";
import { useInboxQueuesBuildNavPick } from "@/components/panel/use-inbox-queues-build-nav-pick";
import type { UseInboxQueuesBuildNavProps } from "@/components/panel/use-inbox-queues-build-nav-props";

export function useInboxQueuesBuildNav({
  conversations,
  crmById,
  actorUserId,
  filter,
  activeId,
  awaitingQueue,
  urgentQueue,
  templateQueue,
}: UseInboxQueuesBuildNavProps) {
  const { crmQueue, overdueQueue, crmHighQueue, crmMineQueue, crmTodayQueue } = useInboxQueuesBuildNavCrm({
    conversations,
    crmById,
    actorUserId,
  });
  const { navIsCrm, replyFilter, navQueue, nextReply, prevReply } = useInboxQueuesBuildNavPick({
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
  });

  return {
    crmQueue,
    overdueQueue,
    crmHighQueue,
    crmMineQueue,
    crmTodayQueue,
    navIsCrm,
    replyFilter,
    navQueue,
    nextReply,
    prevReply,
  };
}