import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import { sortConversationsByCrm } from "@/lib/inbox-shared";
import type { InboxConversation } from "@/server/whatsapp-inbox";

export function buildCrmNavQueues(conversations: InboxConversation[], crmById: Record<string, PhoneFollowupChip>, actorUserId: string) {
  const crmQueue = sortConversationsByCrm(conversations, crmById);
  return {
    crmQueue, overdueQueue: crmQueue.filter((item) => Boolean(crmById[item.id]?.overdue)),
    crmHighQueue: crmQueue.filter((item) => Boolean(crmById[item.id]?.high)),
    crmMineQueue: crmQueue.filter((item) => crmById[item.id]?.assignedTo === actorUserId),
    crmTodayQueue: crmQueue.filter((item) => Boolean(crmById[item.id]?.dueToday)),
  };
}
