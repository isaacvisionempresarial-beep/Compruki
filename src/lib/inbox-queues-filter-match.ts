import type { InboxFilterMatchArgs } from "@/lib/inbox-queues-filter-match-types";
import { conversationPassesWindowFilters } from "@/lib/inbox-queues-filter-match-window";
import { conversationPassesQuery } from "@/lib/inbox-queues-filter-match-query";
import type { InboxConversation } from "@/server/whatsapp-inbox";
export function conversationPassesFilters(item: InboxConversation, { filter, stageFilter, actorUserId, q, qRaw, qDigits, now, crmById }: InboxFilterMatchArgs) {
  const crm = crmById[item.id];
  const blocked = (filter === "mine" && item.assignedTo !== actorUserId) || (filter === "unassigned" && Boolean(item.assignedTo)) || (filter === "unread" && item.unreadCount <= 0)
    || (filter === "crm" && !crm) || (filter === "overdue" && !crm?.overdue) || (filter === "crmhigh" && !crm?.high) || (filter === "crmmine" && crm?.assignedTo !== actorUserId) || (filter === "crmtoday" && !crm?.dueToday);
  if (blocked || !conversationPassesWindowFilters(item, filter, now)) return false;
  if (stageFilter !== "all" && (crm?.stage ?? item.pipelineStage) !== stageFilter) return false;
  return conversationPassesQuery(item, q, qRaw, qDigits, crm?.note || "");
}
