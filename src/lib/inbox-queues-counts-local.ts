import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import { formatWindowLeft } from "@/lib/format";
import type { InboxFilterId } from "@/lib/inbox-shared";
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
  let awaiting = 0;
  let urgent = 0;
  let template = 0;
  let bot = 0;
  let crm = 0;
  let overdue = 0;
  let crmhigh = 0;
  let crmmine = 0;
  let crmtoday = 0;
  for (const item of conversations) {
    if (item.assignedTo === actorUserId) mine += 1;
    if (!item.assignedTo && item.status !== "closed") unassigned += 1;
    if (item.unreadCount > 0) unread += 1;
    const chip = crmById[item.id];
    if (chip) {
      crm += 1;
      if (chip.overdue) overdue += 1;
      if (chip.high) crmhigh += 1;
      if (chip.assignedTo === actorUserId) crmmine += 1;
      if (chip.dueToday) crmtoday += 1;
    }
    if (item.botQueue && item.status !== "closed") bot += 1;
    if (item.lastDirection === "inbound" && item.status !== "closed") {
      awaiting += 1;
      const left = item.lastMessageAt ? formatWindowLeft(item.lastMessageAt, now) : null;
      if (left && left.leftMs <= 0) template += 1;
      else if (left?.urgent && left.leftMs > 0) urgent += 1;
    }
  }
  return {
    all: conversations.length,
    mine,
    unassigned,
    unread,
    awaiting,
    urgent,
    template,
    bot,
    crm,
    overdue,
    crmhigh,
    crmmine,
    crmtoday,
  };
}
