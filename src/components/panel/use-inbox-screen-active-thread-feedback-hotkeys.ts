"use client";

import { inboxFeedback } from "@/components/panel/inbox-feedback";
import { useInboxHotkeys } from "@/components/panel/use-inbox-hotkeys";
import type { UseInboxScreenActiveThreadFeedbackHotkeysInput } from "@/components/panel/use-inbox-screen-active-thread-feedback-hotkeys-types";

export type { UseInboxScreenActiveThreadFeedbackHotkeysInput } from "@/components/panel/use-inbox-screen-active-thread-feedback-hotkeys-types";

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
