"use client";

import { useRouter } from "next/navigation";
import { useInboxArrival } from "@/components/panel/use-inbox-arrival";
import { useInboxAssigneeName } from "@/components/panel/use-inbox-assignee-name";
import { useInboxOpen } from "@/components/panel/use-inbox-open";
import { useInboxQueues } from "@/components/panel/use-inbox-queues";
import { useInboxNowTick, useInboxPollRefresh } from "@/components/panel/use-inbox-refresh";
import { useInboxUrlSync } from "@/components/panel/use-inbox-url-sync";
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
import type { InboxArrivalNotice } from "@/components/panel/use-inbox-arrival";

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
  setBundle: React.Dispatch<React.SetStateAction<InboxBundle>>;
  setMobilePane: React.Dispatch<React.SetStateAction<"list" | "thread">>;
  setQueueNotice: React.Dispatch<React.SetStateAction<string | null>>;
  selectAction: (formData: FormData) => void;
  assignAction: (formData: FormData) => void;
  sendState: InboxActionState;
  openFromNoticeRef: MutableRefObject<(conversationId: string) => void>;
};

export function useInboxScreenNavigation({
  conversations,
  activeId,
  actorUserId,
  crmById,
  filterBadges = null,
  filter,
  setFilter,
  stageFilter,
  setStageFilter,
  query,
  panelQuery,
  assignees,
  setBundle,
  setMobilePane,
  setQueueNotice,
  selectAction,
  assignAction,
  sendState,
  openFromNoticeRef,
}: UseInboxScreenNavigationInput) {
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

  const {
    arrivalNotice,
    setArrivalNotice,
    notifyOffer,
    setNotifyOffer,
    chimeMuted,
    setChimeMuted,
  } = useInboxArrival({
    unreadTotal,
    conversations,
    openFromNoticeRef,
  });

  const {
    navigateInboxFilter,
    openConversation,
    openCrmQueue,
    openNextReply,
    openPrevReply,
    openNextCrm,
  } = useInboxOpen({
    conversations,
    actorUserId,
    filter,
    setFilter,
    navIsCrm,
    replyFilter,
    navQueue,
    crmQueue,
    nextReply,
    prevReply,
    activeId,
    setBundle,
    setMobilePane,
    setQueueNotice,
    setArrivalNotice,
    selectAction,
    assignAction,
    openFromNoticeRef,
    router,
  });

  return {
    nowTick,
    unreadTotal,
    filterCounts,
    crmQueue,
    navIsCrm,
    replyFilter,
    nextReply,
    prevReply,
    replyQueueForUi,
    visible,
    assigneeName,
    arrivalNotice,
    setArrivalNotice,
    notifyOffer,
    setNotifyOffer,
    chimeMuted,
    setChimeMuted,
    navigateInboxFilter,
    openConversation,
    openCrmQueue,
    openNextReply,
    openPrevReply,
    openNextCrm,
  };
}