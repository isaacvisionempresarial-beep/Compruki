import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import type { InboxConversation } from "@/server/whatsapp-inbox";
import type { InboxFilterId } from "@/lib/inbox-shared-state";

export function isCrmNavFilter(filter: InboxFilterId) {
  return (
    filter === "crm" ||
    filter === "overdue" ||
    filter === "crmhigh" ||
    filter === "crmmine" ||
    filter === "crmtoday"
  );
}

/** Filtros que pack() hidrata desde DB; al cambiarlos hay que remount con ?f=. */
export function isPressureFilter(filter: InboxFilterId) {
  return (
    filter === "mine" ||
    filter === "unassigned" ||
    filter === "unread" ||
    filter === "awaiting" ||
    filter === "urgent" ||
    filter === "template" ||
    filter === "bot"
  );
}

export function sortConversationsByCrm(
  rows: InboxConversation[],
  crmById: Record<string, PhoneFollowupChip>,
) {
  return [...rows]
    .filter((item) => Boolean(crmById[item.id]))
    .sort((a, b) => {
      const left = crmById[a.id];
      const right = crmById[b.id];
      if (Boolean(left?.overdue) !== Boolean(right?.overdue)) return left?.overdue ? -1 : 1;
      if (Boolean(left?.high) !== Boolean(right?.high)) return left?.high ? -1 : 1;
      const leftDue = left?.dueLabel || "";
      const rightDue = right?.dueLabel || "";
      if (leftDue !== rightDue) return leftDue.localeCompare(rightDue);
      return (a.lastMessageAt || "").localeCompare(b.lastMessageAt || "");
    });
}