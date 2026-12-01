"use client";

import { useMemo } from "react";
import { filterVisibleConversations } from "@/lib/inbox-queues";
import { useInboxQueuesBuild } from "@/components/panel/use-inbox-queues-build";
import type { UseInboxQueuesInput } from "@/components/panel/use-inbox-queues-props";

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
}: UseInboxQueuesInput) {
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
