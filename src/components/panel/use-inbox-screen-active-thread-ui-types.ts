import type { InboxArrivalNotice } from "@/components/panel/use-inbox-arrival";
import type { UseInboxScreenActiveThreadUiStates } from "@/components/panel/use-inbox-screen-active-thread-ui-types-states";
import type { InboxConversation, InboxMessage } from "@/server/whatsapp-inbox";
import { type PhoneFollowupChip } from "@/lib/crm-contacts";
import type { Dispatch, SetStateAction } from "react";

export type UseInboxScreenActiveThreadUiInput = UseInboxScreenActiveThreadUiStates & {
  bootError: string | null; activeId: string | null;
  active: InboxConversation | null; activeFollowup: PhoneFollowupChip | null;
  messages: InboxMessage[]; nowTick: number;
  phoneCopied: boolean; setPhoneCopied: Dispatch<SetStateAction<boolean>>;
  copiedMsgId: string | null; setCopiedMsgId: Dispatch<SetStateAction<string | null>>;
  brokenMediaIds: Record<string, true>; setBrokenMediaIds: Dispatch<SetStateAction<Record<string, true>>>;
  arrivalNotice: InboxArrivalNotice | null; setArrivalNotice: Dispatch<SetStateAction<InboxArrivalNotice | null>>;
  nextReply: InboxConversation | null | undefined; prevReply: InboxConversation | null | undefined;
  openNextReply: () => void; openPrevReply: () => void;
  typingAction: (formData: FormData) => void;
  resolveFollowAction: (formData: FormData) => void;
  resolvingFollow: boolean;
  createCrmHoy: () => void;
  createCrmTomorrow: () => void;
  advanceActiveCrmStage: () => void;
  markActiveCrmHigh: () => void;
  snoozeActiveCrm: (duePreset: "today" | "tomorrow" | "plus2" | "plus7" | "clear") => void;
};
