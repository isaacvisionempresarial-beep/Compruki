import type { Dispatch, MutableRefObject, SetStateAction } from "react";
import type { InboxConversation } from "@/server/whatsapp-inbox";
import type { InboxArrivalNotice } from "@/components/panel/use-inbox-arrival-types";

export type UseInboxArrivalSignalProps = {
  unreadTotal: number;
  conversations: InboxConversation[];
  openFromNoticeRef: MutableRefObject<(conversationId: string) => void>;
  setArrivalNotice: Dispatch<SetStateAction<InboxArrivalNotice | null>>;
};