"use client";

import type { UseInboxScreenActiveThreadFeedbackHotkeysInput } from "@/components/panel/use-inbox-screen-active-thread-feedback-hotkeys-types";
import type { UseInboxScreenActiveThreadUiInput } from "@/components/panel/use-inbox-screen-active-thread-ui-types";

type ThreadStateSlice = Pick<
  ReturnType<typeof import("@/components/panel/use-inbox-screen-active-thread-state").useInboxScreenActiveThreadState>,
  "threadQuery" | "setThreadQuery"
>;

export function buildInboxScreenActiveThreadUiFeedbackArgs(
  input: UseInboxScreenActiveThreadUiInput,
  threadState: ThreadStateSlice,
): UseInboxScreenActiveThreadFeedbackHotkeysInput {
  return {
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
  };
}