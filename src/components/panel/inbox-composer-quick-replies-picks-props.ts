import type { Dispatch, SetStateAction } from "react";
import type { InboxQuickReply, QuickReplyCategory } from "@/lib/inbox-quick-replies";
import type { InboxConversation } from "@/server/whatsapp-inbox";

export type InboxComposerQuickRepliesPicksProps = {
  active: InboxConversation;
  maybeSignalTyping: () => void;
  setDraft: Dispatch<SetStateAction<string>>;
  quickCategory: QuickReplyCategory | "";
  setQuickCategory: Dispatch<SetStateAction<QuickReplyCategory | "">>;
  quickReplyId: string;
  setQuickReplyId: Dispatch<SetStateAction<string>>;
  quickReplies: InboxQuickReply[];
};
