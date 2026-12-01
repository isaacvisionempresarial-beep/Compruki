"use client";

import { useRouter } from "next/navigation";
import { useInboxAssigneeName } from "@/components/panel/use-inbox-assignee-name";
import { useInboxQueues } from "@/components/panel/use-inbox-queues";
import { useInboxNowTick, useInboxPollRefresh } from "@/components/panel/use-inbox-refresh";
import { useInboxUrlSync } from "@/components/panel/use-inbox-url-sync";
import { type PhoneFollowupChip } from "@/lib/crm-contacts";
import {
  type InboxFilterBadgeCounts,
  type InboxAssignee,
  type InboxActionState,
} from "@/server/whatsapp-inbox-actions";
import type { InboxConversation } from "@/server/whatsapp-inbox";
import {
  type InboxFilterId as FilterId,
  type InboxStageFilter as StageFilter,
} from "@/lib/inbox-shared";

export type UseInboxScreenNavigationQueuesInput = {
  conversations: InboxConversation[];
  activeId: string | null;
  actorUserId: string;
  crmById: Record<string, PhoneFollowupChip>;
  filterBadges?: InboxFilterBadgeCounts | null;
  filter: FilterId;
  stageFilter: StageFilter;
  query: string;
  panelQuery: string;
  assignees: InboxAssignee[];
  sendState: InboxActionState;
};

export function useInboxScreenNavigationQueues({
  conversations,
  activeId,
  actorUserId,
  crmById,
  filterBadges = null,
  filter,
  stageFilter,
  query,
  panelQuery,
  assignees,
  sendState,
}: UseInboxScreenNavigationQueuesInput) {
  const router = useRouter();
  const nowTick = useInboxNowTick();

  const {
    unreadTotal,
    filterCounts,
    busyQueue,
    crmQueue,
    navIsCrm,
    replyFilter,
    navQueue,
    nextReply,
    prevReply,
    replyQueueForUi,
    visible,
  } = useInboxQueues({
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
  });

  useInboxPollRefresh({ router, sendState, busyQueue });
  useInboxUrlSync(activeId, filter);
  const assigneeName = useInboxAssigneeName(assignees);

  return {
    router,
    nowTick,
    unreadTotal,
    filterCounts,
    crmQueue,
    navIsCrm,
    replyFilter,
    navQueue,
    nextReply,
    prevReply,
    replyQueueForUi,
    visible,
    assigneeName,
  };
}