import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import type { InboxConversation } from "@/server/whatsapp-inbox";

export type InboxAsideListItemBadgesProps = {
  item: InboxConversation;
  activeId: string | null;
  crmChip: PhoneFollowupChip | undefined;
  nowTick: number;
  awaiting: boolean;
  windowLeft: { label: string; urgent: boolean } | null;
};