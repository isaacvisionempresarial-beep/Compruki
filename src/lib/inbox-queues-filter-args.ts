import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import type { InboxFilterId, InboxStageFilter } from "@/lib/inbox-shared";
import type { InboxConversation } from "@/server/whatsapp-inbox";

export type FilterVisibleConversationsArgs = {
  conversations: InboxConversation[];
  filter: InboxFilterId;
  stageFilter: InboxStageFilter;
  actorUserId: string;
  query: string;
  panelQuery: string;
  nowTick: number;
  crmById: Record<string, PhoneFollowupChip>;
};
