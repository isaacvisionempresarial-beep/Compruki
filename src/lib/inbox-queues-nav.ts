import { isCrmNavFilter, type InboxFilterId } from "@/lib/inbox-shared";
import type { InboxConversation } from "@/server/whatsapp-inbox";

export function pickNavQueue(
  filter: InboxFilterId,
  queues: {
    awaitingQueue: InboxConversation[];
    urgentQueue: InboxConversation[];
    templateQueue: InboxConversation[];
    crmQueue: InboxConversation[];
    overdueQueue: InboxConversation[];
    crmHighQueue: InboxConversation[];
    crmMineQueue: InboxConversation[];
    crmTodayQueue: InboxConversation[];
  },
) {
  const navIsCrm = isCrmNavFilter(filter);
  const replyQueue =
    filter === "urgent"
      ? queues.urgentQueue
      : filter === "template"
        ? queues.templateQueue
        : queues.awaitingQueue;
  const replyFilter: InboxFilterId =
    filter === "urgent" ? "urgent" : filter === "template" ? "template" : "awaiting";
  const crmNavQueue =
    filter === "overdue"
      ? queues.overdueQueue
      : filter === "crmhigh"
        ? queues.crmHighQueue
        : filter === "crmmine"
          ? queues.crmMineQueue
          : filter === "crmtoday"
            ? queues.crmTodayQueue
            : queues.crmQueue;
  const navQueue = navIsCrm ? crmNavQueue : replyQueue;
  return { navIsCrm, replyQueue, replyFilter, navQueue };
}

export function pickAdjacentInQueue(
  navQueue: InboxConversation[],
  activeId: string | null,
): { next: InboxConversation | null; prev: InboxConversation | null } {
  if (!navQueue.length) return { next: null, prev: null };
  const currentIndex = navQueue.findIndex((item) => item.id === activeId);
  if (currentIndex < 0) {
    return {
      next: navQueue[0] ?? null,
      prev: navQueue[navQueue.length - 1] ?? null,
    };
  }
  return {
    next: navQueue[(currentIndex + 1) % navQueue.length] ?? null,
    prev: navQueue[(currentIndex - 1 + navQueue.length) % navQueue.length] ?? null,
  };
}