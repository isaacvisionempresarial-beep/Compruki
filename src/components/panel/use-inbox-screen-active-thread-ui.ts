"use client";

import { inboxFeedback } from "@/components/panel/inbox-feedback";
import { useInboxHotkeys } from "@/components/panel/use-inbox-hotkeys";
import { useInboxThreadState } from "@/components/panel/use-inbox-thread-state";
import type { InboxArrivalNotice } from "@/components/panel/use-inbox-arrival";
import type { InboxActionState } from "@/server/whatsapp-inbox-actions";
import type { InboxConversation, InboxMessage } from "@/server/whatsapp-inbox";
import { type PhoneFollowupChip } from "@/lib/crm-contacts";
import type { Dispatch, SetStateAction } from "react";

export type UseInboxScreenActiveThreadUiInput = {
  bootError: string | null;
  activeId: string | null;
  active: InboxConversation | null;
  activeFollowup: PhoneFollowupChip | null;
  messages: InboxMessage[];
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
  resolveFollowAction: (formData: FormData) => void;
  resolvingFollow: boolean;
  createCrmHoy: () => void;
  createCrmTomorrow: () => void;
  advanceActiveCrmStage: () => void;
  markActiveCrmHigh: () => void;
  snoozeActiveCrm: (duePreset: "today" | "tomorrow" | "plus2" | "plus7" | "clear") => void;
};

export function useInboxScreenActiveThreadUi({
  bootError,
  activeId,
  active,
  activeFollowup,
  messages,
  nowTick,
  setPhoneCopied,
  setCopiedMsgId,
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
  resolveFollowAction,
  resolvingFollow,
  createCrmHoy,
  createCrmTomorrow,
  advanceActiveCrmStage,
  markActiveCrmHigh,
  snoozeActiveCrm,
}: UseInboxScreenActiveThreadUiInput) {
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
  };
}