import type { Dispatch, SetStateAction } from "react";
import { type InboxFilterId } from "@/lib/inbox-shared";
import type { InboxConversation } from "@/server/whatsapp-inbox";

export type InboxScreenToolbarProps = {
  roleLabel: string;
  navIsCrm: boolean;
  crmQueue: InboxConversation[];
  replyQueueForUi: InboxConversation[];
  filter: InboxFilterId;
  replyFilter: InboxFilterId;
  prevReply: InboxConversation | null;
  openPrevReply: () => void;
  openNextReply: () => void;
  openNextCrm: () => void;
  chimeMuted: boolean;
  setChimeMuted: Dispatch<SetStateAction<boolean>>;
  notifyOffer: boolean;
  setNotifyOffer: Dispatch<SetStateAction<boolean>>;
};
