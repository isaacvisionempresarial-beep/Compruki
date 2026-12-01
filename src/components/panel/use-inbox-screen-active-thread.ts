"use client";

import { useMemo } from "react";
import { inboxFeedback } from "@/components/panel/inbox-feedback";
import { useInboxCrm } from "@/components/panel/use-inbox-crm";
import { useInboxCrmFocus } from "@/components/panel/use-inbox-crm-focus";
import { useInboxHotkeys } from "@/components/panel/use-inbox-hotkeys";
import { useInboxTemplateState } from "@/components/panel/use-inbox-template-state";
import { useInboxThreadState } from "@/components/panel/use-inbox-thread-state";
import { normalizeCrmPhone } from "@/lib/crm-contacts";
import type { InboxArrivalNotice } from "@/components/panel/use-inbox-arrival";
import { type InboxQuickReply } from "@/lib/inbox-quick-replies";
import {
  type InboxActionState,
  type InboxTemplateOption,
} from "@/server/whatsapp-inbox-actions";
import type { InboxConversation, InboxMessage } from "@/server/whatsapp-inbox";
import {
  type InboxBundle,
  type InboxFilterId as FilterId,
} from "@/lib/inbox-shared";
import type { Dispatch, MutableRefObject, SetStateAction } from "react";

export type UseInboxScreenActiveThreadInput = {
  bootError: string | null;
  templates?: InboxTemplateOption[];
  quickReplies?: InboxQuickReply[];
  businessPhoneLabel?: string;
  actorUserId: string;
  filter: FilterId;
  conversations: InboxConversation[];
  activeId: string | null;
  messages: InboxMessage[];
  bundle: InboxBundle;
  crmFocusId: string | null;
  setCrmFocusId: Dispatch<SetStateAction<string | null>>;
  crmQueueAdvanceRef: MutableRefObject<
    (state: InboxActionState, mode: "resolve" | "triage") => void
  >;
  crmTriageAdvanceIntentRef: MutableRefObject<boolean>;
  setQueueNotice: Dispatch<SetStateAction<string | null>>;
  openCrmQueue: (conversationId: string, preferFilter?: FilterId) => void;
  nowTick: number;
  phoneCopied: boolean;
  setPhoneCopied: Dispatch<SetStateAction<boolean>>;
  copiedMsgId: string | null;
  setCopiedMsgId: Dispatch<SetStateAction<string | null>>;
  brokenMediaIds: Record<string, true>;
  setBrokenMediaIds: Dispatch<SetStateAction<Record<string, true>>>;
  arrivalNotice: InboxArrivalNotice | null;
  setArrivalNotice: Dispatch<SetStateAction<InboxArrivalNotice | null>>;
  nextReply: InboxConversation | null | undefined;
  prevReply: InboxConversation | null | undefined;
  openNextReply: () => void;
  openPrevReply: () => void;
  selectState: InboxActionState;
  sendState: InboxActionState;
  draftState: InboxActionState;
  resolveFollowState: InboxActionState;
  crmStageState: InboxActionState;
  crmMetaState: InboxActionState;
  crmNoteState: InboxActionState;
  openState: InboxActionState;
  stageState: InboxActionState;
  assignState: InboxActionState;
  takeOverState: InboxActionState;
  renameState: InboxActionState;
  followState: InboxActionState;
  readState: InboxActionState;
  typingAction: (formData: FormData) => void;
  followAction: (formData: FormData) => void;
  crmMetaAction: (formData: FormData) => void;
  crmStageAction: (formData: FormData) => void;
  resolveFollowAction: (formData: FormData) => void;
  following: boolean;
  savingCrmMeta: boolean;
  movingCrmStage: boolean;
  resolvingFollow: boolean;
};

export function useInboxScreenActiveThread({
  bootError,
  templates = [],
  actorUserId,
  filter,
  conversations,
  activeId,
  messages,
  bundle,
  crmFocusId,
  setCrmFocusId,
  crmQueueAdvanceRef,
  crmTriageAdvanceIntentRef,
  setQueueNotice,
  openCrmQueue,
  nowTick,
  phoneCopied,
  setPhoneCopied,
  copiedMsgId,
  setCopiedMsgId,
  brokenMediaIds,
  setBrokenMediaIds,
  arrivalNotice,
  setArrivalNotice,
  nextReply,
  prevReply,
  openNextReply,
  openPrevReply,
  selectState,
  sendState,
  draftState,
  resolveFollowState,
  crmStageState,
  crmMetaState,
  crmNoteState,
  openState,
  stageState,
  assignState,
  takeOverState,
  renameState,
  followState,
  readState,
  typingAction,
  followAction,
  crmMetaAction,
  crmStageAction,
  resolveFollowAction,
  following,
  savingCrmMeta,
  movingCrmStage,
  resolvingFollow,
}: UseInboxScreenActiveThreadInput) {
  const active = useMemo(
    () => conversations.find((item) => item.id === activeId) ?? null,
    [conversations, activeId],
  );
  const phoneKey = active ? normalizeCrmPhone(active.phone) || active.phone : "";
  const contextReady = Boolean(active && bundle.ordersForId === active.id);
  const shownOrders = contextReady ? bundle.activeOrders : [];
  const extraOrders = contextReady ? bundle.activeOrderExtra : 0;
  const openFollowups = contextReady ? bundle.activeFollowups : [];
  const activeFollowup = useMemo(() => {
    if (!contextReady || openFollowups.length === 0) return null;
    return openFollowups.find((item) => item.id === crmFocusId) ?? openFollowups[0] ?? null;
  }, [contextReady, openFollowups, crmFocusId]);

  const {
    templateKey,
    setTemplateKey,
    templateVarValues,
    setTemplateVarValues,
    selectedTemplate,
    templatePositions,
    templateValuesJoined,
  } = useInboxTemplateState({
    templates,
    activeContactName: active?.contactName,
  });

  const cycleCrmFollowup = useInboxCrmFocus({
    contextReady,
    openFollowups,
    activeFollowupId: activeFollowup?.id,
    crmFocusId,
    setCrmFocusId,
  });

  const {
    createCrmHoy,
    createCrmTomorrow,
    snoozeActiveCrm,
    advanceActiveCrmStage,
    markActiveCrmHigh,
  } = useInboxCrm({
    activeId,
    active,
    activeFollowup,
    messages,
    filter,
    actorUserId,
    following,
    savingCrmMeta,
    movingCrmStage,
    followAction,
    crmMetaAction,
    crmStageAction,
    crmTriageAdvanceIntentRef,
    crmQueueAdvanceRef,
    setCrmFocusId,
    setQueueNotice,
    openCrmQueue,
  });

  const {
    threadRef,
    composerRef,
    composerKey,
    draft,
    setDraft,
    quickCategory,
    setQuickCategory,
    quickReplyId,
    setQuickReplyId,
    showFailed,
    setShowFailed,
    threadQuery,
    setThreadQuery,
    failedCount,
    threadMessages,
    customerWindow,
    withinCustomerWindow,
    maybeSignalTyping,
    copyActivePhone,
    copyMessageBody,
  } = useInboxThreadState({
    activeId,
    active,
    messages,
    nowTick,
    sendState,
    draftState,
    typingAction,
    setPhoneCopied,
    setCopiedMsgId,
    setBrokenMediaIds,
  });

  const { feedbackError, feedbackOk, feedbackOkIsWarn } = inboxFeedback({
    bootError,
    sendState,
    draftState,
    resolveFollowState,
    crmStageState,
    crmMetaState,
    crmNoteState,
    openState,
    stageState,
    assignState,
    takeOverState,
    renameState,
    followState,
    readState,
    selectState,
  });

  useInboxHotkeys({
    threadQuery,
    setThreadQuery,
    arrivalNotice,
    setArrivalNotice,
    active,
    activeFollowup,
    resolvingFollow,
    resolveFollowAction,
    createCrmHoy,
    createCrmTomorrow,
    advanceActiveCrmStage,
    markActiveCrmHigh,
    snoozeActiveCrm,
    nextReply,
    prevReply,
    openNextReply,
    openPrevReply,
  });

  return {
    active,
    phoneKey,
    contextReady,
    shownOrders,
    extraOrders,
    openFollowups,
    activeFollowup,
    templateKey,
    setTemplateKey,
    templateVarValues,
    setTemplateVarValues,
    selectedTemplate,
    templatePositions,
    templateValuesJoined,
    cycleCrmFollowup,
    createCrmHoy,
    createCrmTomorrow,
    snoozeActiveCrm,
    advanceActiveCrmStage,
    markActiveCrmHigh,
    threadRef,
    composerRef,
    composerKey,
    draft,
    setDraft,
    quickCategory,
    setQuickCategory,
    quickReplyId,
    setQuickReplyId,
    showFailed,
    setShowFailed,
    threadQuery,
    setThreadQuery,
    failedCount,
    threadMessages,
    customerWindow,
    withinCustomerWindow,
    maybeSignalTyping,
    copyActivePhone,
    copyMessageBody,
    feedbackError,
    feedbackOk,
    feedbackOkIsWarn,
    phoneCopied,
    copiedMsgId,
    brokenMediaIds,
    setBrokenMediaIds,
  };
}