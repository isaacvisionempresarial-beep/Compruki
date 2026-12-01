"use client";

import { useInboxScreenNavigationOpenArrival } from "@/components/panel/use-inbox-screen-navigation-open-arrival";
import { useInboxScreenNavigationQueues } from "@/components/panel/use-inbox-screen-navigation-queues";
import { type PhoneFollowupChip } from "@/lib/crm-contacts";
import {
  type InboxFilterBadgeCounts,
  type InboxAssignee,
} from "@/server/whatsapp-inbox-actions";
import type { InboxConversation } from "@/server/whatsapp-inbox";
import {
  type InboxBundle,
  type InboxFilterId as FilterId,
  type InboxStageFilter as StageFilter,
} from "@/lib/inbox-shared";
import type { Dispatch, MutableRefObject, SetStateAction } from "react";
import type { InboxActionState } from "@/server/whatsapp-inbox-actions";

export type UseInboxScreenNavigationInput = {
  conversations: InboxConversation[];
  activeId: string | null;
  actorUserId: string;
  crmById: Record<string, PhoneFollowupChip>;
  filterBadges?: InboxFilterBadgeCounts | null;
  filter: FilterId;
  setFilter: Dispatch<SetStateAction<FilterId>>;
  stageFilter: StageFilter;
  setStageFilter: Dispatch<SetStateAction<StageFilter>>;
  query: string;
  panelQuery: string;
  assignees: InboxAssignee[];
  setBundle: Dispatch<SetStateAction<InboxBundle>>;
  setMobilePane: Dispatch<SetStateAction<"list" | "thread">>;
  setQueueNotice: Dispatch<SetStateAction<string | null>>;
  selectAction: (formData: FormData) => void;
  assignAction: (formData: FormData) => void;
  sendState: InboxActionState;
  openFromNoticeRef: MutableRefObject<(conversationId: string) => void>;
};

export function useInboxScreenNavigation(input: UseInboxScreenNavigationInput) {
  const queues = useInboxScreenNavigationQueues({
    conversations: input.conversations,
    activeId: input.activeId,
    actorUserId: input.actorUserId,
    crmById: input.crmById,
    filterBadges: input.filterBadges,
    filter: input.filter,
    stageFilter: input.stageFilter,
    query: input.query,
    panelQuery: input.panelQuery,
    assignees: input.assignees,
    sendState: input.sendState,
  });

  const openArrival = useInboxScreenNavigationOpenArrival({
    router: queues.router,
    conversations: input.conversations,
    actorUserId: input.actorUserId,
    filter: input.filter,
    setFilter: input.setFilter,
    navIsCrm: queues.navIsCrm,
    replyFilter: queues.replyFilter,
    navQueue: queues.navQueue,
    crmQueue: queues.crmQueue,
    nextReply: queues.nextReply,
    prevReply: queues.prevReply,
    activeId: input.activeId,
    setBundle: input.setBundle,
    setMobilePane: input.setMobilePane,
    setQueueNotice: input.setQueueNotice,
    selectAction: input.selectAction,
    assignAction: input.assignAction,
    openFromNoticeRef: input.openFromNoticeRef,
    unreadTotal: queues.unreadTotal,
  });

  return {
    nowTick: queues.nowTick,
    unreadTotal: queues.unreadTotal,
    filterCounts: queues.filterCounts,
    crmQueue: queues.crmQueue,
    navIsCrm: queues.navIsCrm,
    replyFilter: queues.replyFilter,
    nextReply: queues.nextReply,
    prevReply: queues.prevReply,
    replyQueueForUi: queues.replyQueueForUi,
    visible: queues.visible,
    assigneeName: queues.assigneeName,
    ...openArrival,
  };
}