import type { Dispatch, SetStateAction } from "react";
import type { InboxMessage } from "@/server/whatsapp-inbox";

export type UseInboxThreadMessagesProps = {
  activeId: string | null;
  messages: InboxMessage[];
  setPhoneCopied: (value: boolean) => void;
  setCopiedMsgId: Dispatch<SetStateAction<string | null>>;
  setBrokenMediaIds: Dispatch<SetStateAction<Record<string, true>>>;
};