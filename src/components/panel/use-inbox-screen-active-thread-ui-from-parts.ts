"use client";

import type { UseInboxScreenActiveThreadInput } from "@/components/panel/use-inbox-screen-active-thread-types";
import type { UseInboxScreenActiveThreadUiInput } from "@/components/panel/use-inbox-screen-active-thread-ui-types";
import type { InboxConversation } from "@/server/whatsapp-inbox";
import { type PhoneFollowupChip } from "@/lib/crm-contacts";

export type BuildInboxScreenActiveThreadUiFromPartsArgs = {
  input: UseInboxScreenActiveThreadInput;
  active: InboxConversation | null;
  activeFollowup: PhoneFollowupChip | null;
  createCrmHoy: () => void;
  createCrmTomorrow: () => void;
  advanceActiveCrmStage: () => void;
  markActiveCrmHigh: () => void;
  snoozeActiveCrm: (duePreset: "today" | "tomorrow" | "plus2" | "plus7" | "clear") => void;
};

export function buildInboxScreenActiveThreadUiFromParts({
  input,
  active,
  activeFollowup,
  createCrmHoy,
  createCrmTomorrow,
  advanceActiveCrmStage,
  markActiveCrmHigh,
  snoozeActiveCrm,
}: BuildInboxScreenActiveThreadUiFromPartsArgs): UseInboxScreenActiveThreadUiInput {
  return {
    bootError: input.bootError,
    activeId: input.activeId,
    active,
    activeFollowup,
    messages: input.messages,
    nowTick: input.nowTick,
    phoneCopied: input.phoneCopied,
    setPhoneCopied: input.setPhoneCopied,
    copiedMsgId: input.copiedMsgId,
    setCopiedMsgId: input.setCopiedMsgId,
    brokenMediaIds: input.brokenMediaIds,
    setBrokenMediaIds: input.setBrokenMediaIds,
    arrivalNotice: input.arrivalNotice,
    setArrivalNotice: input.setArrivalNotice,
    nextReply: input.nextReply,
    prevReply: input.prevReply,
    openNextReply: input.openNextReply,
    openPrevReply: input.openPrevReply,
    selectState: input.selectState,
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
    typingAction: input.typingAction,
    resolveFollowAction: input.resolveFollowAction,
    resolvingFollow: input.resolvingFollow,
    createCrmHoy,
    createCrmTomorrow,
    advanceActiveCrmStage,
    markActiveCrmHigh,
    snoozeActiveCrm,
  };
}
