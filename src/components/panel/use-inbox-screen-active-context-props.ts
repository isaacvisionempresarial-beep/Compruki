import type { InboxBundle } from "@/lib/inbox-shared";
import type { InboxConversation } from "@/server/whatsapp-inbox";
import type { Dispatch, SetStateAction } from "react";

export type UseInboxScreenActiveContextInput = {
  conversations: InboxConversation[];
  activeId: string | null;
  bundle: InboxBundle;
  crmFocusId: string | null;
  setCrmFocusId: Dispatch<SetStateAction<string | null>>;
};