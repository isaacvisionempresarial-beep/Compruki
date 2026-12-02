import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import type { InboxFilterId } from "@/lib/inbox-shared";
import { tallyBasicInboxCounts } from "@/lib/inbox-queues-counts-local-basic";
import { tallyWindowFilterCounts } from "@/lib/inbox-queues-counts-local-window";
import type { InboxConversation } from "@/server/whatsapp-inbox";
export function computeLocalInboxFilterCounts(conversations: InboxConversation[], actorUserId: string, crmById: Record<string, PhoneFollowupChip>, now = Date.now()): Record<InboxFilterId, number> {
  const basic = tallyBasicInboxCounts(conversations, actorUserId, crmById);
  const { awaiting, urgent, template } = tallyWindowFilterCounts(conversations, now);
  return { all: conversations.length, ...basic, awaiting, urgent, template }; }
