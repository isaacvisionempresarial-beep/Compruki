import type { InboxFilterId as FilterId } from "@/lib/inbox-shared";
import type { InboxConversation } from "@/server/whatsapp-inbox";

export type UseInboxQueuesBuildNavPickProps = {
  filter: FilterId;
  activeId: string | null;
  awaitingQueue: InboxConversation[];
  urgentQueue: InboxConversation[];
  templateQueue: InboxConversation[];
  crmQueue: InboxConversation[];
  overdueQueue: InboxConversation[];
  crmHighQueue: InboxConversation[];
  crmMineQueue: InboxConversation[];
  crmTodayQueue: InboxConversation[];
};