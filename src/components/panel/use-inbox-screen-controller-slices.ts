"use client";

import { useInboxScreenActiveThread } from "@/components/panel/use-inbox-screen-active-thread";
import { useInboxScreenNavigation } from "@/components/panel/use-inbox-screen-navigation";
import { useInboxScreenSession } from "@/components/panel/use-inbox-screen-session";
import { type InboxQuickReply } from "@/lib/inbox-quick-replies";
import {
  type InboxFilterBadgeCounts,
  type InboxAssignee,
  type InboxTemplateOption,
} from "@/server/whatsapp-inbox-actions";
import type { InboxConversation, InboxMessage } from "@/server/whatsapp-inbox";
import {
  type PhoneFollowupChip,
  type PhoneOrderChip,
} from "@/lib/crm-contacts";
import {
  type InboxFilterId as FilterId,
} from "@/lib/inbox-shared";

export type UseInboxScreenControllerSlicesInput = {
  initialConversations: InboxConversation[];
  initialActiveId: string | null;
  initialMessages: InboxMessage[];
  initialActiveOrders?: PhoneOrderChip[];
  initialActiveOrderExtra?: number;
  initialActiveFollowup?: PhoneFollowupChip | null;
  initialActiveFollowups?: PhoneFollowupChip[];
  initialCrmById?: Record<string, PhoneFollowupChip>;
  assignees: InboxAssignee[];
  templates?: InboxTemplateOption[];
  actorUserId: string;
  bootError: string | null;
  initialFilter?: FilterId;
  filterBadges?: InboxFilterBadgeCounts | null;
  quickReplies?: InboxQuickReply[];
};

export function useInboxScreenControllerSlices(input: UseInboxScreenControllerSlicesInput) {
  const session = useInboxScreenSession({
    initialConversations: input.initialConversations,
    initialActiveId: input.initialActiveId,
    initialMessages: input.initialMessages,
    initialActiveOrders: input.initialActiveOrders,
    initialActiveOrderExtra: input.initialActiveOrderExtra,
    initialActiveFollowup: input.initialActiveFollowup,
    initialActiveFollowups: input.initialActiveFollowups,
    initialCrmById: input.initialCrmById,
    initialFilter: input.initialFilter,
  });

  const navigation = useInboxScreenNavigation({
    conversations: session.conversations,
    activeId: session.activeId,
    actorUserId: input.actorUserId,
    crmById: session.crmById,
    filterBadges: input.filterBadges,
    filter: session.filter,
    setFilter: session.setFilter,
    stageFilter: session.stageFilter,
    setStageFilter: session.setStageFilter,
    query: session.query,
    panelQuery: session.panelQuery,
    assignees: input.assignees,
    setBundle: session.setBundle,
    setMobilePane: session.setMobilePane,
    setQueueNotice: session.setQueueNotice,
    selectAction: session.actions.selectAction,
    assignAction: session.actions.assignAction,
    sendState: session.actions.sendState,
    openFromNoticeRef: session.openFromNoticeRef,
  });

  const activeThread = useInboxScreenActiveThread({
    bootError: input.bootError,
    templates: input.templates,
    actorUserId: input.actorUserId,
    filter: session.filter,
    conversations: session.conversations,
    activeId: session.activeId,
    messages: session.messages,
    bundle: session.bundle,
    crmFocusId: session.crmFocusId,
    setCrmFocusId: session.setCrmFocusId,
    crmQueueAdvanceRef: session.crmQueueAdvanceRef,
    crmTriageAdvanceIntentRef: session.crmTriageAdvanceIntentRef,
    setQueueNotice: session.setQueueNotice,
    openCrmQueue: navigation.openCrmQueue,
    nowTick: navigation.nowTick,
    phoneCopied: session.phoneCopied,
    setPhoneCopied: session.setPhoneCopied,
    copiedMsgId: session.copiedMsgId,
    setCopiedMsgId: session.setCopiedMsgId,
    brokenMediaIds: session.brokenMediaIds,
    setBrokenMediaIds: session.setBrokenMediaIds,
    arrivalNotice: navigation.arrivalNotice,
    setArrivalNotice: navigation.setArrivalNotice,
    nextReply: navigation.nextReply,
    prevReply: navigation.prevReply,
    openNextReply: navigation.openNextReply,
    openPrevReply: navigation.openPrevReply,
    selectState: session.actions.selectState,
    sendState: session.actions.sendState,
    draftState: session.actions.draftState,
    resolveFollowState: session.actions.resolveFollowState,
    crmStageState: session.actions.crmStageState,
    crmMetaState: session.actions.crmMetaState,
    crmNoteState: session.actions.crmNoteState,
    openState: session.actions.openState,
    stageState: session.actions.stageState,
    assignState: session.actions.assignState,
    takeOverState: session.actions.takeOverState,
    renameState: session.actions.renameState,
    followState: session.actions.followState,
    readState: session.actions.readState,
    typingAction: session.actions.typingAction,
    followAction: session.actions.followAction,
    crmMetaAction: session.actions.crmMetaAction,
    crmStageAction: session.actions.crmStageAction,
    resolveFollowAction: session.actions.resolveFollowAction,
    following: session.actions.following,
    savingCrmMeta: session.actions.savingCrmMeta,
    movingCrmStage: session.actions.movingCrmStage,
    resolvingFollow: session.actions.resolvingFollow,
  });

  return { session, navigation, activeThread };
}