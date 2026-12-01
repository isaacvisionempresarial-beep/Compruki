import type { MutableRefObject } from "react";
import type { InboxConversation } from "@/server/whatsapp-inbox";

export type InboxArrivalNotice = {
  id: string;
  name: string;
  preview: string;
};

export type UseInboxArrivalInput = {
  unreadTotal: number;
  conversations: InboxConversation[];
  openFromNoticeRef: MutableRefObject<(conversationId: string) => void>;
};
