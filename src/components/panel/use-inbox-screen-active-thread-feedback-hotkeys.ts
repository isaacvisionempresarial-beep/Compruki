"use client";

import { inboxFeedback } from "@/components/panel/inbox-feedback";
import { useInboxHotkeys } from "@/components/panel/use-inbox-hotkeys";
import type { InboxArrivalNotice } from "@/components/panel/use-inbox-arrival";
import type { InboxActionState } from "@/server/whatsapp-inbox-actions";
import type { InboxConversation } from "@/server/whatsapp-inbox";
import { type PhoneFollowupChip } from "@/lib/crm-contacts";
import type { Dispatch, SetStateAction } from "react";

export type UseInboxScreenActiveThreadFeedbackHotkeysInput = {
  bootError: string | null;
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
  selectState: InboxActionState;
  threadQuery: string;
  setThreadQuery: Dispatch<SetStateAction<string>>;
  arrivalNotice: InboxArrivalNotice | null;
  setArrivalNotice: Dispatch<SetStateAction<InboxArrivalNotice | null>>;
  active: InboxConversation | null;
  activeFollowup: PhoneFollowupChip | null;
  resolvingFollow: boolean;
  resolveFollowAction: (formData: FormData) => void;
  createCrmHoy: () => void;
  createCrmTomorrow: () => void;
  advanceActiveCrmStage: () => void;
  markActiveCrmHigh: () => void;
  snoozeActiveCrm: (duePreset: "today" | "tomorrow" | "plus2" | "plus7" | "clear") => void;
  nextReply: InboxConversation | null | undefined;
  prevReply: InboxConversation | null | undefined;
  openNextReply: () => void;
  openPrevReply: () => void;
};

export function useInboxScreenActiveThreadFeedbackHotkeys(
  input: UseInboxScreenActiveThreadFeedbackHotkeysInput,
) {
  const { feedbackError, feedbackOk, feedbackOkIsWarn } = inboxFeedback({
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
  });

  useInboxHotkeys({
    threadQuery: input.threadQuery,
    setThreadQuery: input.setThreadQuery,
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

  return { feedbackError, feedbackOk, feedbackOkIsWarn };
}