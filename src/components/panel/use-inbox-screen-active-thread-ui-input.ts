"use client";

import type { UseInboxScreenActiveThreadUiInput } from "@/components/panel/use-inbox-screen-active-thread-ui";
import type { InboxArrivalNotice } from "@/components/panel/use-inbox-arrival";
import type { InboxActionState } from "@/server/whatsapp-inbox-actions";
import type { InboxConversation, InboxMessage } from "@/server/whatsapp-inbox";
import { type PhoneFollowupChip } from "@/lib/crm-contacts";
import type { Dispatch, SetStateAction } from "react";

export type BuildInboxScreenActiveThreadUiInputArgs = {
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

export function buildInboxScreenActiveThreadUiInput(
  args: BuildInboxScreenActiveThreadUiInputArgs,
): UseInboxScreenActiveThreadUiInput {
  return args;
}