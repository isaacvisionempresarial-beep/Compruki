import type { Dispatch, SetStateAction } from "react";
import type { PhoneOrderChip } from "@/lib/crm-contacts";
import type { InboxConversation } from "@/server/whatsapp-inbox";
import type { InboxComposerActionFn } from "@/components/panel/inbox-composer-props";

export type InboxComposerQuickRepliesActionsProps = {
  active: InboxConversation;
  drafting: boolean;
  draftAction: InboxComposerActionFn;
  maybeSignalTyping: () => void;
  shownOrders: PhoneOrderChip[];
  setDraft: Dispatch<SetStateAction<string>>;
};