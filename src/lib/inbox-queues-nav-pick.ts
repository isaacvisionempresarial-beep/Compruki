import { isCrmNavFilter, type InboxFilterId } from "@/lib/inbox-shared";
import type { InboxConversation } from "@/server/whatsapp-inbox";

export function pickNavQueue(
  filter: InboxFilterId,
  queues: {
    awaitingQueue: InboxConversation[]; urgentQueue: InboxConversation[]; templateQueue: InboxConversation[]; crmQueue: InboxConversation[];
    overdueQueue: InboxConversation[]; crmHighQueue: InboxConversation[]; crmMineQueue: InboxConversation[]; crmTodayQueue: InboxConversation[];
  },
) {
  const navIsCrm = isCrmNavFilter(filter);
  const replyQueue = filter === "urgent" ? queues.urgentQueue : filter === "template" ? queues.templateQueue : queues.awaitingQueue;
  const replyFilter: InboxFilterId = filter === "urgent" ? "urgent" : filter === "template" ? "template" : "awaiting";
  const crmByFilter: Partial<Record<InboxFilterId, InboxConversation[]>> = {
    overdue: queues.overdueQueue, crmhigh: queues.crmHighQueue, crmmine: queues.crmMineQueue, crmtoday: queues.crmTodayQueue,
  };
  const navQueue = navIsCrm ? crmByFilter[filter] ?? queues.crmQueue : replyQueue;
  return { navIsCrm, replyQueue, replyFilter, navQueue };
}
