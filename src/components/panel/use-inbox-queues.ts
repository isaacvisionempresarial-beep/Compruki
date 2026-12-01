"use client";

import { useMemo } from "react";
import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import { filterVisibleConversations } from "@/lib/inbox-queues";
import type { InboxFilterId as FilterId, InboxStageFilter as StageFilter } from "@/lib/inbox-shared";
import type { InboxFilterBadgeCounts } from "@/server/whatsapp-inbox-actions";
import type { InboxConversation } from "@/server/whatsapp-inbox";
import { useInboxQueuesBuild } from "@/components/panel/use-inbox-queues-build";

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
  const built = useInboxQueuesBuild({
    conversations,
    actorUserId,
    crmById,
    filterBadges,
    filter,
    nowTick,
    activeId,
  });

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
    ...built,
    replyQueueForUi: built.navQueue,
    visible,
  };
}