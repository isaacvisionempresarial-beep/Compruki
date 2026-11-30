import { phonesMatchLast10, type PhoneFollowupChip } from "@/lib/crm-contacts";
import { formatWindowLeft } from "@/lib/format";
import {
  isCrmNavFilter,
  sortConversationsByCrm,
  type InboxFilterId,
  type InboxStageFilter,
} from "@/lib/inbox-shared";
import type { InboxConversation } from "@/server/whatsapp-inbox";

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
  const list = conversations.filter((item) => {
    if (filter === "mine" && item.assignedTo !== actorUserId) return false;
    if (filter === "unassigned" && item.assignedTo) return false;
    if (filter === "unread" && item.unreadCount <= 0) return false;
    if (filter === "crm" && !crmById[item.id]) return false;
    if (filter === "overdue" && !crmById[item.id]?.overdue) return false;
    if (filter === "crmhigh" && !crmById[item.id]?.high) return false;
    if (filter === "crmmine" && crmById[item.id]?.assignedTo !== actorUserId) return false;
    if (filter === "crmtoday" && !crmById[item.id]?.dueToday) return false;
    if (filter === "awaiting" && item.lastDirection !== "inbound") return false;
    if (filter === "urgent") {
      if (item.lastDirection !== "inbound" || item.status === "closed") return false;
      const left = item.lastMessageAt ? formatWindowLeft(item.lastMessageAt, now) : null;
      if (!left?.urgent || left.leftMs <= 0) return false;
    }
    if (filter === "template") {
      if (item.lastDirection !== "inbound" || item.status === "closed") return false;
      const left = item.lastMessageAt ? formatWindowLeft(item.lastMessageAt, now) : null;
      if (!left || left.leftMs > 0) return false;
    }
    if (filter === "bot") {
      if (item.status === "closed" || !item.botQueue) return false;
    }
    if (stageFilter !== "all") {
      const stage = crmById[item.id]?.stage ?? item.pipelineStage;
      if (stage !== stageFilter) return false;
    }
    if (!q) return true;
    const crmNote = crmById[item.id]?.note || "";
    const hay = `${item.contactName} ${item.phone} ${item.lastMessagePreview} ${crmNote}`.toLowerCase();
    if (hay.includes(q)) return true;
    if (qDigits && item.phone.replace(/\D/g, "").includes(qDigits)) return true;
    return phonesMatchLast10(item.phone, qRaw);
  });
  if (isCrmNavFilter(filter)) {
    return sortConversationsByCrm(list, crmById);
  }
  if (
    filter !== "awaiting" &&
    filter !== "urgent" &&
    filter !== "template" &&
    filter !== "bot"
  ) {
    return list;
  }
  return [...list].sort((a, b) => (a.lastMessageAt || "").localeCompare(b.lastMessageAt || ""));
}