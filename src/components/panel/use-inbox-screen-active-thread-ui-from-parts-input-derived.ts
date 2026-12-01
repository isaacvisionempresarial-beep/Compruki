import type { BuildInboxScreenActiveThreadUiFromPartsArgs } from "@/components/panel/use-inbox-screen-active-thread-ui-from-parts-args";

export function inboxScreenActiveThreadUiFromInput(input: BuildInboxScreenActiveThreadUiFromPartsArgs["input"]) {
  return {
    bootError: input.bootError, activeId: input.activeId, messages: input.messages, nowTick: input.nowTick,
    phoneCopied: input.phoneCopied, setPhoneCopied: input.setPhoneCopied,
    copiedMsgId: input.copiedMsgId, setCopiedMsgId: input.setCopiedMsgId,
    brokenMediaIds: input.brokenMediaIds, setBrokenMediaIds: input.setBrokenMediaIds,
    arrivalNotice: input.arrivalNotice, setArrivalNotice: input.setArrivalNotice,
    nextReply: input.nextReply, prevReply: input.prevReply,
    openNextReply: input.openNextReply, openPrevReply: input.openPrevReply,
    selectState: input.selectState, sendState: input.sendState, draftState: input.draftState,
    resolveFollowState: input.resolveFollowState, crmStageState: input.crmStageState,
    crmMetaState: input.crmMetaState, crmNoteState: input.crmNoteState,
    openState: input.openState, stageState: input.stageState, assignState: input.assignState,
    takeOverState: input.takeOverState, renameState: input.renameState, followState: input.followState,
    readState: input.readState, typingAction: input.typingAction,
    resolveFollowAction: input.resolveFollowAction, resolvingFollow: input.resolvingFollow,
  };
}