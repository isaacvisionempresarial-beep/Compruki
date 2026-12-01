import { type PhoneFollowupChip, type PhoneOrderChip } from "@/lib/crm-contacts";
import type { InboxConversation, InboxMessage } from "@/server/whatsapp-inbox";
import { type InboxFilterId as FilterId } from "@/lib/inbox-shared";

export type UseInboxScreenSessionInput = {
  initialConversations: InboxConversation[];
  initialActiveId: string | null;
  initialMessages: InboxMessage[];
  initialActiveOrders?: PhoneOrderChip[];
  initialActiveOrderExtra?: number;
  initialActiveFollowup?: PhoneFollowupChip | null;
  initialActiveFollowups?: PhoneFollowupChip[];
  initialCrmById?: Record<string, PhoneFollowupChip>;
  initialFilter?: FilterId;
};