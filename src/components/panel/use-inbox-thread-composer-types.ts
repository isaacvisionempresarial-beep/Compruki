import type { InboxMessage } from "@/server/whatsapp-inbox";
import type { InboxActionState } from "@/server/whatsapp-inbox-actions";

export type FormAction = (payload: FormData) => void;

export type UseInboxThreadComposerInput = {
  activeId: string | null;
  messages: InboxMessage[];
  nowTick: number;
  sendState: InboxActionState;
  draftState: InboxActionState;
  typingAction: FormAction;
};

export type CustomerWindow = {
  open: boolean;
  leftLabel: string;
  urgent: boolean;
};
