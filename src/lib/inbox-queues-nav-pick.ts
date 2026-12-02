import { isCrmNavFilter, type InboxFilterId } from "@/lib/inbox-shared";
import type { InboxConversation } from "@/server/whatsapp-inbox";
import type { NavQueues } from "@/lib/inbox-queues-nav-types";

export function pickNavQueue(filter: InboxFilterId, queues: NavQueues) {
  const navIsCrm = isCrmNavFilter(filter);
  const replyQueue = filter === "urgent" ? queues.urgentQueue : filter === "template" ? queues.templateQueue : queues.awaitingQueue;
  const replyFilter: InboxFilterId = filter === "urgent" ? "urgent" : filter === "template" ? "template" : "awaiting";
  const crmByFilter: Partial<Record<InboxFilterId, InboxConversation[]>> = {
    overdue: queues.overdueQueue, crmhigh: queues.crmHighQueue, crmmine: queues.crmMineQueue, crmtoday: queues.crmTodayQueue,
  };
  const navQueue = navIsCrm ? crmByFilter[filter] ?? queues.crmQueue : replyQueue;
  return { navIsCrm, replyQueue, replyFilter, navQueue };
}
