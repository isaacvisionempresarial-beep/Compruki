import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import type { InboxFilterId as FilterId } from "@/lib/inbox-shared";
import type { InboxConversation } from "@/server/whatsapp-inbox";

export type UseInboxQueuesBuildNavProps = {
  conversations: InboxConversation[];
  crmById: Record<string, PhoneFollowupChip>;
  actorUserId: string;
  filter: FilterId;
  activeId: string | null;
  awaitingQueue: InboxConversation[];
  urgentQueue: InboxConversation[];
  templateQueue: InboxConversation[];
};