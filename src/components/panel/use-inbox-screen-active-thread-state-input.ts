import type { InboxActionState } from "@/server/whatsapp-inbox-actions";
import type { InboxConversation, InboxMessage } from "@/server/whatsapp-inbox";
import type { Dispatch, SetStateAction } from "react";

export type UseInboxScreenActiveThreadStateInput = {
  activeId: string | null; active: InboxConversation | null;
  messages: InboxMessage[]; nowTick: number;
  sendState: InboxActionState; draftState: InboxActionState;
  typingAction: (formData: FormData) => void; setPhoneCopied: Dispatch<SetStateAction<boolean>>;
  setCopiedMsgId: Dispatch<SetStateAction<string | null>>; setBrokenMediaIds: Dispatch<SetStateAction<Record<string, true>>>;
};
