import {
  isCrmNavFilter,
  sortConversationsByCrm,
} from "@/lib/inbox-shared";
import { conversationPassesFilters } from "@/lib/inbox-queues-filter-match";
import type { FilterVisibleConversationsArgs } from "@/lib/inbox-queues-filter-args";

export function filterVisibleConversations({
  conversations,
  filter,
  stageFilter,
  actorUserId,
  query,
  panelQuery,
  nowTick,
  crmById,
}: FilterVisibleConversationsArgs) {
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
