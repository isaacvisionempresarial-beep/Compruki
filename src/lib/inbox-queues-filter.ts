import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import {
  isCrmNavFilter,
  sortConversationsByCrm,
  type InboxFilterId,
  type InboxStageFilter,
} from "@/lib/inbox-shared";
import type { InboxConversation } from "@/server/whatsapp-inbox";
import { conversationPassesFilters } from "@/lib/inbox-queues-filter-match";

export function filterVisibleConversations({
  conversations,
  filter,
  stageFilter,
  actorUserId,
  query,
  panelQuery,
  nowTick,
  crmById,
}: {
  conversations: InboxConversation[];
  filter: InboxFilterId;
  stageFilter: InboxStageFilter;
  actorUserId: string;
  query: string;
  panelQuery: string;
  nowTick: number;
  crmById: Record<string, PhoneFollowupChip>;
}) {
  const qRaw = (query.trim() || panelQuery.trim()).toLowerCase();
  const q = qRaw.replace(/\s+/g, "");
  const qDigits = qRaw.replace(/\D/g, "");
  const now = nowTick;
  const list = conversations.filter((item) =>
    conversationPassesFilters(item, {
      filter,
      stageFilter,
      actorUserId,
      q,
      qRaw,
      qDigits,
      now,
      crmById,
    }),
  );
  if (isCrmNavFilter(filter)) {
    return sortConversationsByCrm(list, crmById);
  }
  if (filter !== "awaiting" && filter !== "urgent" && filter !== "template" && filter !== "bot") {
    return list;
  }
  return [...list].sort((a, b) => (a.lastMessageAt || "").localeCompare(b.lastMessageAt || ""));
}
