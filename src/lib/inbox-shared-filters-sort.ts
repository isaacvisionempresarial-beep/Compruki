import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import type { InboxConversation } from "@/server/whatsapp-inbox";
export function sortConversationsByCrm(rows: InboxConversation[], crmById: Record<string, PhoneFollowupChip>) {
  return [...rows]
    .filter((item) => Boolean(crmById[item.id]))
    .sort((a, b) => {
      const [left, right] = [crmById[a.id], crmById[b.id]];
      if (Boolean(left?.overdue) !== Boolean(right?.overdue)) return left?.overdue ? -1 : 1;
      if (Boolean(left?.high) !== Boolean(right?.high)) return left?.high ? -1 : 1;
      const [leftDue, rightDue] = [left?.dueLabel || "", right?.dueLabel || ""];
      if (leftDue !== rightDue) return leftDue.localeCompare(rightDue);
      return (a.lastMessageAt || "").localeCompare(b.lastMessageAt || "");
    });
}
