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
import type { Dispatch, SetStateAction } from "react";
import type { UseInboxScreenActiveThreadCrmInput } from "@/components/panel/use-inbox-screen-active-thread-types-crm";

export type UseInboxScreenActiveThreadInput = UseInboxScreenActiveThreadCrmInput & {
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
  openState: InboxActionState;
  stageState: InboxActionState;
  assignState: InboxActionState;
  takeOverState: InboxActionState;
  renameState: InboxActionState;
  followState: InboxActionState;
  readState: InboxActionState;
  typingAction: (formData: FormData) => void;
  followAction: (formData: FormData) => void;
};
