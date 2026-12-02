import { type PhoneFollowupChip } from "@/lib/crm-contacts";
import type { InboxConversation, InboxMessage } from "@/server/whatsapp-inbox";
import type { InboxActionState } from "@/server/whatsapp-inbox-actions";

export type { InboxFilterId, InboxStageFilter } from "@/lib/inbox-shared-filter-types";

export const inboxEmptyState: InboxActionState = {
  error: null, ok: null, draft: null, conversations: [], activeId: null, messages: [],
  activeOrders: [], activeOrderExtra: 0, activeFollowup: null, activeFollowups: [], crmById: {},
};

export type InboxBundle = {
  conversations: InboxConversation[]; activeId: string | null; messages: InboxMessage[];
  activeOrders: import("@/lib/crm-contacts").PhoneOrderChip[]; activeOrderExtra: number;
  activeFollowup: PhoneFollowupChip | null; activeFollowups: PhoneFollowupChip[];
  crmById: Record<string, PhoneFollowupChip>; ordersForId: string | null;
};
