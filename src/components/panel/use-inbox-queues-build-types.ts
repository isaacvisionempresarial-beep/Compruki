import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import type { InboxFilterId as FilterId } from "@/lib/inbox-shared";
import type { InboxFilterBadgeCounts } from "@/server/whatsapp-inbox-actions";
import type { InboxConversation } from "@/server/whatsapp-inbox";

export type UseInboxQueuesBuildInput = {
  conversations: InboxConversation[];
  actorUserId: string;
  crmById: Record<string, PhoneFollowupChip>;
  filterBadges: InboxFilterBadgeCounts | null;
  filter: FilterId;
  nowTick: number;
  activeId: string | null;
};
