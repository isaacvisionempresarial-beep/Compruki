"use client";

import { useMemo } from "react";
import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import {
  buildAwaitingQueue,
  buildCrmNavQueues,
  buildTemplateQueue,
  buildUrgentQueue,
  computeInboxFilterCounts,
  filterVisibleConversations,
  pickAdjacentInQueue,
  pickNavQueue,
} from "@/lib/inbox-queues";
import type { InboxFilterId as FilterId, InboxStageFilter as StageFilter } from "@/lib/inbox-shared";
import type { InboxFilterBadgeCounts } from "@/server/whatsapp-inbox-actions";
import type { InboxConversation } from "@/server/whatsapp-inbox";

/** Colas, filtros y navegación CRM/presión del Inbox. */
export function useInboxQueues({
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
}: {
  conversations: InboxConversation[];
  actorUserId: string;
  crmById: Record<string, PhoneFollowupChip>;
  filterBadges: InboxFilterBadgeCounts | null;
  filter: FilterId;
  stageFilter: StageFilter;
  query: string;
  panelQuery: string;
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
  const urgentQueue = useMemo(
    () => buildUrgentQueue(awaitingQueue, nowTick),
    [awaitingQueue, nowTick],
  );
  const templateQueue = useMemo(
    () => buildTemplateQueue(awaitingQueue, nowTick),
    [awaitingQueue, nowTick],
  );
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

  const visible = useMemo(
    () =>
      filterVisibleConversations({
        conversations,
        filter,
        stageFilter,
        actorUserId,
        query,
        panelQuery,
        nowTick,
        crmById,
      }),
    [conversations, filter, stageFilter, actorUserId, query, panelQuery, nowTick, crmById],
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
    replyQueueForUi: navQueue,
    visible,
  };
}
