import type { Dispatch, RefObject, SetStateAction } from "react";
import type { InboxMessage } from "@/server/whatsapp-inbox";
import type { InboxThreadMessagesPropsActions } from "@/components/panel/inbox-thread-messages-props-actions";

export type InboxThreadMessagesProps = InboxThreadMessagesPropsActions & {
  threadRef: RefObject<HTMLDivElement | null>;
  threadQuery: string;
  messages: InboxMessage[];
  threadMessages: InboxMessage[];
  failedCount: number;
  showFailed: boolean;
  setShowFailed: Dispatch<SetStateAction<boolean>>;
};
