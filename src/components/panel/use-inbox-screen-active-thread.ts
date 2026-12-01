"use client";

import { buildInboxScreenActiveThreadUiInput } from "@/components/panel/use-inbox-screen-active-thread-ui-input";
import { useInboxScreenActiveContext } from "@/components/panel/use-inbox-screen-active-context";
import { useInboxScreenActiveTemplatesCrm } from "@/components/panel/use-inbox-screen-active-templates-crm";
import { useInboxScreenActiveThreadUi } from "@/components/panel/use-inbox-screen-active-thread-ui";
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

export function useInboxScreenActiveThread(input: UseInboxScreenActiveThreadInput) {
  const context = useInboxScreenActiveContext({
    conversations: input.conversations,
    activeId: input.activeId,
    bundle: input.bundle,
    crmFocusId: input.crmFocusId,
    setCrmFocusId: input.setCrmFocusId,
  });

  const templatesCrm = useInboxScreenActiveTemplatesCrm({
    templates: input.templates,
    active: context.active,
    activeId: input.activeId,
    activeFollowup: context.activeFollowup,
    messages: input.messages,
    filter: input.filter,
    actorUserId: input.actorUserId,
    following: input.following,
    savingCrmMeta: input.savingCrmMeta,
    movingCrmStage: input.movingCrmStage,
    followAction: input.followAction,
    crmMetaAction: input.crmMetaAction,
    crmStageAction: input.crmStageAction,
    crmTriageAdvanceIntentRef: input.crmTriageAdvanceIntentRef,
    crmQueueAdvanceRef: input.crmQueueAdvanceRef,
    setCrmFocusId: input.setCrmFocusId,
    setQueueNotice: input.setQueueNotice,
    openCrmQueue: input.openCrmQueue,
  });

  const threadUi = useInboxScreenActiveThreadUi(
    buildInboxScreenActiveThreadUiInput({
      bootError: input.bootError,
      activeId: input.activeId,
      active: context.active,
      activeFollowup: context.activeFollowup,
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
      createCrmHoy: templatesCrm.createCrmHoy,
      createCrmTomorrow: templatesCrm.createCrmTomorrow,
      advanceActiveCrmStage: templatesCrm.advanceActiveCrmStage,
      markActiveCrmHigh: templatesCrm.markActiveCrmHigh,
      snoozeActiveCrm: templatesCrm.snoozeActiveCrm,
    }),
  );

  return {
    ...context,
    ...templatesCrm,
    ...threadUi,
    phoneCopied: input.phoneCopied,
    copiedMsgId: input.copiedMsgId,
    brokenMediaIds: input.brokenMediaIds,
    setBrokenMediaIds: input.setBrokenMediaIds,
  };
}