import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import type { InboxFilterId } from "@/lib/inbox-shared";
import { tallyCrmChipCounts } from "@/lib/inbox-queues-counts-local-crm";
import { tallyWindowFilterCounts } from "@/lib/inbox-queues-counts-local-window";
import type { InboxConversation } from "@/server/whatsapp-inbox";

export function computeLocalInboxFilterCounts(
  conversations: InboxConversation[],
  actorUserId: string,
  crmById: Record<string, PhoneFollowupChip>,
  now = Date.now(),
): Record<InboxFilterId, number> {
  let mine = 0;
  let unassigned = 0;
  let unread = 0;
  let crm = 0;
  let overdue = 0;
  let crmhigh = 0;
  let crmmine = 0;
  let crmtoday = 0;
  let bot = 0;
  for (const item of conversations) {
    if (item.assignedTo === actorUserId) mine += 1;
    if (!item.assignedTo && item.status !== "closed") unassigned += 1;
    if (item.unreadCount > 0) unread += 1;
    const tallies = tallyCrmChipCounts(crmById[item.id], actorUserId);
    crm += tallies.crm;
    overdue += tallies.overdue;
    crmhigh += tallies.crmhigh;
    crmmine += tallies.crmmine;
    crmtoday += tallies.crmtoday;
    if (item.botQueue && item.status !== "closed") bot += 1;
  }
  const windowCounts = tallyWindowFilterCounts(conversations, now);
  return {
    all: conversations.length,
    mine,
    unassigned,
    unread,
    awaiting: windowCounts.awaiting,
    urgent: windowCounts.urgent,
    template: windowCounts.template,
    bot,
    crm,
    overdue,
    crmhigh,
    crmmine,
    crmtoday,
  };
}
