import type { InboxConversation } from "@/server/whatsapp-inbox";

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
