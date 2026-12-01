import type { Dispatch, SetStateAction } from "react";
import type { InboxBundle } from "@/lib/inbox-shared";
import type { InboxConversation } from "@/server/whatsapp-inbox";

export type BuildOpenConversationProps = {
  conversations: InboxConversation[];
  actorUserId: string;
  setBundle: Dispatch<SetStateAction<InboxBundle>>;
  setMobilePane: Dispatch<SetStateAction<"list" | "thread">>;
  setQueueNotice: Dispatch<SetStateAction<string | null>>;
  selectAction: (payload: FormData) => void;
  assignAction: (payload: FormData) => void;
};