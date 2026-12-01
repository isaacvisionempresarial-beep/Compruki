import type { InboxFilterId } from "@/lib/inbox-shared";
import type { InboxConversation } from "@/server/whatsapp-inbox";

export type InboxScreenToolbarQueueProps = {
  navIsCrm: boolean;
  crmQueue: InboxConversation[];
  replyQueueForUi: InboxConversation[];
  filter: InboxFilterId;
  replyFilter: InboxFilterId;
  prevReply: InboxConversation | null;
  openPrevReply: () => void;
  openNextReply: () => void;
  openNextCrm: () => void;
};