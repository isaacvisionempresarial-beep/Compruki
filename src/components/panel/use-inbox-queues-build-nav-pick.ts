"use client";

import { useMemo } from "react";
import { pickAdjacentInQueue, pickNavQueue } from "@/lib/inbox-queues";
import type { InboxFilterId as FilterId } from "@/lib/inbox-shared";
import type { InboxConversation } from "@/server/whatsapp-inbox";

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
}: {
  filter: FilterId;
  activeId: string | null;
  awaitingQueue: InboxConversation[];
  urgentQueue: InboxConversation[];
  templateQueue: InboxConversation[];
  crmQueue: InboxConversation[];
  overdueQueue: InboxConversation[];
  crmHighQueue: InboxConversation[];
  crmMineQueue: InboxConversation[];
  crmTodayQueue: InboxConversation[];
}) {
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
