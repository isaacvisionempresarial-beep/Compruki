import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import type { InboxFilterId, InboxStageFilter } from "@/lib/inbox-shared";
import { conversationPassesWindowFilters } from "@/lib/inbox-queues-filter-match-window";
import { conversationPassesQuery } from "@/lib/inbox-queues-filter-match-query";
import type { InboxConversation } from "@/server/whatsapp-inbox";

export function conversationPassesFilters(
  item: InboxConversation,
  {
    filter,
    stageFilter,
    actorUserId,
    q,
    qRaw,
    qDigits,
    now,
    crmById,
  }: {
    filter: InboxFilterId;
    stageFilter: InboxStageFilter;
    actorUserId: string;
    q: string;
    qRaw: string;
    qDigits: string;
    now: number;
    crmById: Record<string, PhoneFollowupChip>;
  },
) {
  if (filter === "mine" && item.assignedTo !== actorUserId) return false;
  if (filter === "unassigned" && item.assignedTo) return false;
  if (filter === "unread" && item.unreadCount <= 0) return false;
  if (filter === "crm" && !crmById[item.id]) return false;
  if (filter === "overdue" && !crmById[item.id]?.overdue) return false;
  if (filter === "crmhigh" && !crmById[item.id]?.high) return false;
  if (filter === "crmmine" && crmById[item.id]?.assignedTo !== actorUserId) return false;
  if (filter === "crmtoday" && !crmById[item.id]?.dueToday) return false;
  if (!conversationPassesWindowFilters(item, filter, now)) return false;
  if (stageFilter !== "all") {
    const stage = crmById[item.id]?.stage ?? item.pipelineStage;
    if (stage !== stageFilter) return false;
  }
  return conversationPassesQuery(item, q, qRaw, qDigits, crmById[item.id]?.note || "");
}
