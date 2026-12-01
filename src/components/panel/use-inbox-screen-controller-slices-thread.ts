"use client";

import type { UseInboxScreenActiveThreadInput } from "@/components/panel/use-inbox-screen-active-thread-types";
import type { UseInboxScreenControllerSlicesInput } from "@/components/panel/use-inbox-screen-controller-slices-types";
import type { useInboxScreenNavigation } from "@/components/panel/use-inbox-screen-navigation";
import type { useInboxScreenSession } from "@/components/panel/use-inbox-screen-session";

type Session = ReturnType<typeof useInboxScreenSession>;
type Navigation = ReturnType<typeof useInboxScreenNavigation>;

export function buildInboxScreenControllerSlicesThreadInput(
  input: UseInboxScreenControllerSlicesInput,
  session: Session,
  navigation: Navigation,
): UseInboxScreenActiveThreadInput {
  return {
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
  };
}
