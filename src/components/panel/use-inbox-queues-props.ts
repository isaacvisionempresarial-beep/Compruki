import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import type { InboxFilterId as FilterId, InboxStageFilter as StageFilter } from "@/lib/inbox-shared";
import type { InboxFilterBadgeCounts } from "@/server/whatsapp-inbox-actions";
import type { InboxConversation } from "@/server/whatsapp-inbox";

export type UseInboxQueuesInput = {
  conversations: InboxConversation[];
  actorUserId: string;
  crmById: Record<string, PhoneFollowupChip>;
  filterBadges: InboxFilterBadgeCounts | null;
  filter: FilterId;
  stageFilter: StageFilter;
  query: string;
  panelQuery: string;
  nowTick: number;
  activeId: string | null;
};
