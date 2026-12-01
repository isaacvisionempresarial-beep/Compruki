import type { InboxFilterId } from "@/lib/inbox-shared";
import type { InboxFilterBadgeCountsLike } from "@/lib/inbox-queues-types";

export function mergeInboxFilterCounts(
  local: Record<InboxFilterId, number>,
  filterBadges: InboxFilterBadgeCountsLike,
): Record<InboxFilterId, number> {
  return {
    all: local.all,
    mine: Math.max(local.mine, filterBadges.mine),
    unassigned: Math.max(local.unassigned, filterBadges.unassigned),
    unread: Math.max(local.unread, filterBadges.unread),
    awaiting: Math.max(local.awaiting, filterBadges.awaiting),
    urgent: Math.max(local.urgent, filterBadges.urgent),
    template: Math.max(local.template, filterBadges.template),
    bot: Math.max(local.bot, filterBadges.bot),
    crm: Math.max(local.crm, filterBadges.crm),
    overdue: Math.max(local.overdue, filterBadges.overdue),
    crmhigh: Math.max(local.crmhigh, filterBadges.crmhigh),
    crmmine: Math.max(local.crmmine, filterBadges.crmmine),
    crmtoday: Math.max(local.crmtoday, filterBadges.crmtoday),
  } satisfies Record<InboxFilterId, number>;
}
