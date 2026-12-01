"use client";

import type { InboxScreenLayoutProps } from "@/components/panel/inbox-screen-layout";
import { buildInboxScreenLayoutProps } from "@/components/panel/use-inbox-screen-layout-props";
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

export type UseInboxScreenControllerInput = {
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
  roleLabel: string;
  bootError: string | null;
  businessPhoneLabel?: string;
  initialFilter?: FilterId;
  filterBadges?: InboxFilterBadgeCounts | null;
  quickReplies?: InboxQuickReply[];
};

export function useInboxScreenController({
  initialConversations,
  initialActiveId,
  initialMessages,
  initialActiveOrders = [],
  initialActiveOrderExtra = 0,
  initialActiveFollowup = null,
  initialActiveFollowups = [],
  initialCrmById = {},
  assignees,
  templates = [],
  actorUserId,
  roleLabel,
  bootError,
  businessPhoneLabel = "",
  initialFilter = "all",
  filterBadges = null,
  quickReplies = [],
}: UseInboxScreenControllerInput): InboxScreenLayoutProps {
  const session = useInboxScreenSession({
    initialConversations,
    initialActiveId,
    initialMessages,
    initialActiveOrders,
    initialActiveOrderExtra,
    initialActiveFollowup,
    initialActiveFollowups,
    initialCrmById,
    initialFilter,
  });

  const { actions } = session;

  const navigation = useInboxScreenNavigation({
    conversations: session.conversations,
    activeId: session.activeId,
    actorUserId,
    crmById: session.crmById,
    filterBadges,
    filter: session.filter,
    setFilter: session.setFilter,
    stageFilter: session.stageFilter,
    setStageFilter: session.setStageFilter,
    query: session.query,
    panelQuery: session.panelQuery,
    assignees,
    setBundle: session.setBundle,
    setMobilePane: session.setMobilePane,
    setQueueNotice: session.setQueueNotice,
    selectAction: actions.selectAction,
    assignAction: actions.assignAction,
    sendState: actions.sendState,
    openFromNoticeRef: session.openFromNoticeRef,
  });

  const activeThread = useInboxScreenActiveThread({
    bootError,
    templates,
    actorUserId,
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
    selectState: actions.selectState,
    sendState: actions.sendState,
    draftState: actions.draftState,
    resolveFollowState: actions.resolveFollowState,
    crmStageState: actions.crmStageState,
    crmMetaState: actions.crmMetaState,
    crmNoteState: actions.crmNoteState,
    openState: actions.openState,
    stageState: actions.stageState,
    assignState: actions.assignState,
    takeOverState: actions.takeOverState,
    renameState: actions.renameState,
    followState: actions.followState,
    readState: actions.readState,
    typingAction: actions.typingAction,
    followAction: actions.followAction,
    crmMetaAction: actions.crmMetaAction,
    crmStageAction: actions.crmStageAction,
    resolveFollowAction: actions.resolveFollowAction,
    following: actions.following,
    savingCrmMeta: actions.savingCrmMeta,
    movingCrmStage: actions.movingCrmStage,
    resolvingFollow: actions.resolvingFollow,
  });

  return buildInboxScreenLayoutProps({
    roleLabel,
    actorUserId,
    assignees,
    businessPhoneLabel,
    templates,
    quickReplies,
    session,
    navigation,
    activeThread,
  });
}