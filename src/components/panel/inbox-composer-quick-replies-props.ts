import type { Dispatch, SetStateAction } from "react";
import type { InboxQuickReply, QuickReplyCategory } from "@/lib/inbox-quick-replies";
import type { PhoneOrderChip } from "@/lib/crm-contacts";
import type { InboxConversation } from "@/server/whatsapp-inbox";
import type { InboxComposerActionFn } from "@/components/panel/inbox-composer-props";

export type InboxComposerQuickRepliesProps = {
  active: InboxConversation;
  drafting: boolean;
  draftAction: InboxComposerActionFn;
  maybeSignalTyping: () => void;
  shownOrders: PhoneOrderChip[];
  setDraft: Dispatch<SetStateAction<string>>;
  quickCategory: QuickReplyCategory | "";
  setQuickCategory: Dispatch<SetStateAction<QuickReplyCategory | "">>;
  quickReplyId: string;
  setQuickReplyId: Dispatch<SetStateAction<string>>;
  quickReplies: InboxQuickReply[];
};