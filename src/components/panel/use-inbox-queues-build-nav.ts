"use client";

import { useMemo } from "react";
import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import {
  buildCrmNavQueues,
  pickAdjacentInQueue,
  pickNavQueue,
} from "@/lib/inbox-queues";
import type { InboxFilterId as FilterId } from "@/lib/inbox-shared";
import type { InboxConversation } from "@/server/whatsapp-inbox";

export function useInboxQueuesBuildNav({
  conversations,
  crmById,
  actorUserId,
  filter,
  activeId,
  awaitingQueue,
  urgentQueue,
  templateQueue,
}: {
  conversations: InboxConversation[];
  crmById: Record<string, PhoneFollowupChip>;
  actorUserId: string;
  filter: FilterId;
  activeId: string | null;
  awaitingQueue: InboxConversation[];
  urgentQueue: InboxConversation[];
  templateQueue: InboxConversation[];
}) {
  const { crmQueue, overdueQueue, crmHighQueue, crmMineQueue, crmTodayQueue } = useMemo(
    () => buildCrmNavQueues(conversations, crmById, actorUserId),
    [conversations, crmById, actorUserId],
  );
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
