import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import type { InboxConversation } from "@/server/whatsapp-inbox";

export type InboxAsideListItemProps = {
  item: InboxConversation;
  activeId: string | null;
  crmChip: PhoneFollowupChip | undefined;
  nowTick: number;
  openConversation: (conversationId: string, opts?: { claimIfFree?: boolean }) => void;
  assigneeName: (userId: string) => string;
};