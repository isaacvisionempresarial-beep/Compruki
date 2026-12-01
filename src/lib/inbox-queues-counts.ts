import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import type { InboxFilterId } from "@/lib/inbox-shared";
import type { InboxFilterBadgeCountsLike } from "@/lib/inbox-queues-types";
import { mergeInboxFilterCounts } from "@/lib/inbox-queues-counts-merge";
import { computeLocalInboxFilterCounts } from "@/lib/inbox-queues-counts-local";
import type { InboxConversation } from "@/server/whatsapp-inbox";

export function computeInboxFilterCounts(
  conversations: InboxConversation[],
  actorUserId: string,
  crmById: Record<string, PhoneFollowupChip>,
  filterBadges: InboxFilterBadgeCountsLike | null,
  now = Date.now(),
): Record<InboxFilterId, number> {
  const local = computeLocalInboxFilterCounts(conversations, actorUserId, crmById, now);
  if (!filterBadges) return local;
  return mergeInboxFilterCounts(local, filterBadges as InboxFilterBadgeCountsLike);
}
