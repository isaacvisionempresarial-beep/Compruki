"use client";

import { useMemo } from "react";
import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import {
  buildAwaitingQueue,
  buildCrmNavQueues,
  buildTemplateQueue,
  buildUrgentQueue,
  computeInboxFilterCounts,
  pickAdjacentInQueue,
  pickNavQueue,
} from "@/lib/inbox-queues";
import type { InboxFilterId as FilterId } from "@/lib/inbox-shared";
import type { InboxFilterBadgeCounts } from "@/server/whatsapp-inbox-actions";
import type { InboxConversation } from "@/server/whatsapp-inbox";

/** Colas derivadas del Inbox (presión, CRM y navegación). */
export function useInboxQueuesBuild({
  conversations,
  actorUserId,
  crmById,
  filterBadges,
  filter,
  nowTick,
  activeId,
}: {
  conversations: InboxConversation[];
  actorUserId: string;
  crmById: Record<string, PhoneFollowupChip>;
  filterBadges: InboxFilterBadgeCounts | null;
  filter: FilterId;
  nowTick: number;
  activeId: string | null;
}) {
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
    unreadTotal,
    filterCounts,
    busyQueue,
    awaitingQueue,
    urgentQueue,
    templateQueue,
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