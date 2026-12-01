import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import type { InboxFilterId, InboxStageFilter } from "@/lib/inbox-shared";

export type InboxFilterMatchArgs = {
  filter: InboxFilterId;
  stageFilter: InboxStageFilter;
  actorUserId: string;
  q: string;
  qRaw: string;
  qDigits: string;
  now: number;
  crmById: Record<string, PhoneFollowupChip>;
};
