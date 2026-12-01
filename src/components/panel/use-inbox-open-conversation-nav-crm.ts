import { isCrmNavFilter, type InboxFilterId as FilterId } from "@/lib/inbox-shared";
import type { InboxConversation } from "@/server/whatsapp-inbox";

export function createOpenCrmQueue(
  setFilter: (filter: FilterId) => void,
  openConversation: (conversationId: string, opts?: { claimIfFree?: boolean }) => void,
) {
  return function openCrmQueue(conversationId: string, preferFilter: FilterId = "crm") {
    setFilter(isCrmNavFilter(preferFilter) ? preferFilter : "crm");
    openConversation(conversationId, { claimIfFree: true });
  };
}

export function createOpenNextCrm({
  navIsCrm,
  navQueue,
  crmQueue,
  activeId,
  filter,
  openCrmQueue,
}: {
  navIsCrm: boolean;
  navQueue: InboxConversation[];
  crmQueue: InboxConversation[];
  activeId: string | null;
  filter: FilterId;
  openCrmQueue: (conversationId: string, preferFilter?: FilterId) => void;
}) {
  return function openNextCrm() {
    const queue = navIsCrm ? navQueue : crmQueue;
    if (!queue.length) return;
    const currentIndex = queue.findIndex((item) => item.id === activeId);
    const next = currentIndex < 0 ? queue[0] : queue[(currentIndex + 1) % queue.length];
    if (!next) return;
    openCrmQueue(next.id, navIsCrm ? filter : "crm");
  };
}
