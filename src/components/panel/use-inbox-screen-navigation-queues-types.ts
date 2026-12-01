import { type PhoneFollowupChip } from "@/lib/crm-contacts";
import {
  type InboxFilterId as FilterId,
  type InboxStageFilter as StageFilter,
} from "@/lib/inbox-shared";
import type { InboxConversation } from "@/server/whatsapp-inbox";
import {
  type InboxFilterBadgeCounts,
  type InboxAssignee,
  type InboxActionState,
} from "@/server/whatsapp-inbox-actions";

export type UseInboxScreenNavigationQueuesInput = {
  conversations: InboxConversation[];
  activeId: string | null;
  actorUserId: string;
  crmById: Record<string, PhoneFollowupChip>;
  filterBadges?: InboxFilterBadgeCounts | null;
  filter: FilterId;
  stageFilter: StageFilter;
  query: string;
  panelQuery: string;
  assignees: InboxAssignee[];
  sendState: InboxActionState;
};
