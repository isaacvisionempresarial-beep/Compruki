import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import { tallyCrmChipCounts } from "@/lib/inbox-queues-counts-local-crm";
import type { InboxConversation } from "@/server/whatsapp-inbox";
export function tallyBasicInboxCounts(conversations: InboxConversation[], actorUserId: string, crmById: Record<string, PhoneFollowupChip>) {
  const counts = { mine: 0, unassigned: 0, unread: 0, bot: 0, crm: 0, overdue: 0, crmhigh: 0, crmmine: 0, crmtoday: 0 };
  for (const item of conversations) {
    const tallies = tallyCrmChipCounts(crmById[item.id], actorUserId);
    if (item.assignedTo === actorUserId) counts.mine += 1; if (item.unreadCount > 0) counts.unread += 1;
    if (!item.assignedTo && item.status !== "closed") counts.unassigned += 1;
    if (item.botQueue && item.status !== "closed") counts.bot += 1;
    for (const key of ["crm", "overdue", "crmhigh", "crmmine", "crmtoday"] as const) counts[key] += tallies[key];
  }
  return counts;
}
