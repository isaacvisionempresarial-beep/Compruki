import type { InboxFilterId } from "@/lib/inbox-shared";
import type { InboxFilterBadgeCountsLike } from "@/lib/inbox-queues-types";
export function mergeInboxFilterCounts(local: Record<InboxFilterId, number>, filterBadges: InboxFilterBadgeCountsLike): Record<InboxFilterId, number> {
  const max = (id: keyof InboxFilterBadgeCountsLike) => Math.max(local[id], filterBadges[id]);
  return {
    all: local.all, mine: max("mine"), unassigned: max("unassigned"), unread: max("unread"), awaiting: max("awaiting"), urgent: max("urgent"),
    template: max("template"), bot: max("bot"), crm: max("crm"), overdue: max("overdue"), crmhigh: max("crmhigh"), crmmine: max("crmmine"), crmtoday: max("crmtoday"),
  } satisfies Record<InboxFilterId, number>;
}
