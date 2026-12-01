"use client";

import { useInboxScreenActiveThreadFeedbackHotkeys } from "@/components/panel/use-inbox-screen-active-thread-feedback-hotkeys";
import { useInboxScreenActiveThreadState } from "@/components/panel/use-inbox-screen-active-thread-state";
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

export function useInboxScreenActiveThreadUi(input: UseInboxScreenActiveThreadUiInput) {
  const threadState = useInboxScreenActiveThreadState({
    activeId: input.activeId,
    active: input.active,
    messages: input.messages,
    nowTick: input.nowTick,
    sendState: input.sendState,
    draftState: input.draftState,
    typingAction: input.typingAction,
    setPhoneCopied: input.setPhoneCopied,
    setCopiedMsgId: input.setCopiedMsgId,
    setBrokenMediaIds: input.setBrokenMediaIds,
  });

  const feedback = useInboxScreenActiveThreadFeedbackHotkeys({
    bootError: input.bootError,
    sendState: input.sendState,
    draftState: input.draftState,
    resolveFollowState: input.resolveFollowState,
    crmStageState: input.crmStageState,
    crmMetaState: input.crmMetaState,
    crmNoteState: input.crmNoteState,
    openState: input.openState,
    stageState: input.stageState,
    assignState: input.assignState,
    takeOverState: input.takeOverState,
    renameState: input.renameState,
    followState: input.followState,
    readState: input.readState,
    selectState: input.selectState,
    threadQuery: threadState.threadQuery,
    setThreadQuery: threadState.setThreadQuery,
    arrivalNotice: input.arrivalNotice,
    setArrivalNotice: input.setArrivalNotice,
    active: input.active,
    activeFollowup: input.activeFollowup,
    resolvingFollow: input.resolvingFollow,
    resolveFollowAction: input.resolveFollowAction,
    createCrmHoy: input.createCrmHoy,
    createCrmTomorrow: input.createCrmTomorrow,
    advanceActiveCrmStage: input.advanceActiveCrmStage,
    markActiveCrmHigh: input.markActiveCrmHigh,
    snoozeActiveCrm: input.snoozeActiveCrm,
    nextReply: input.nextReply,
    prevReply: input.prevReply,
    openNextReply: input.openNextReply,
    openPrevReply: input.openPrevReply,
  });

  return { ...threadState, ...feedback };
}