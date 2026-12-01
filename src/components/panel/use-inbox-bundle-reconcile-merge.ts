import type { InboxBundle } from "@/lib/inbox-shared";
import type { PhoneFollowupChip, PhoneOrderChip } from "@/lib/crm-contacts";
import type { InboxConversation, InboxMessage } from "@/server/whatsapp-inbox";

export function mergeInboxBundleReconcile(
  prev: InboxBundle,
  {
    initialConversations,
    initialMessages,
    initialActiveId,
    initialActiveOrders,
    initialActiveOrderExtra,
    initialActiveFollowup,
    initialActiveFollowups,
    initialCrmById,
  }: {
    initialConversations: InboxConversation[];
    initialMessages: InboxMessage[];
    initialActiveId: string | null;
    initialActiveOrders: PhoneOrderChip[];
    initialActiveOrderExtra: number;
    initialActiveFollowup: PhoneFollowupChip | null;
    initialActiveFollowups: PhoneFollowupChip[];
    initialCrmById: Record<string, PhoneFollowupChip>;
  },
): InboxBundle {
  const nextActive = prev.activeId || initialActiveId;
  const serverHasActive =
    Boolean(nextActive) &&
    (nextActive === initialActiveId || initialConversations.some((item) => item.id === nextActive));
  const useServerThread = Boolean(serverHasActive && nextActive === initialActiveId);
  const keepLocal = !useServerThread && prev.activeId === nextActive;
  const followupsFallback =
    initialActiveFollowups.length > 0
      ? initialActiveFollowups
      : initialActiveFollowup
        ? [initialActiveFollowup]
        : [];
  return {
    conversations: initialConversations,
    activeId: nextActive,
    messages: useServerThread ? initialMessages : keepLocal ? prev.messages : initialMessages,
    activeOrders: useServerThread ? initialActiveOrders : keepLocal ? prev.activeOrders : initialActiveOrders,
    activeOrderExtra: useServerThread
      ? initialActiveOrderExtra
      : keepLocal
        ? prev.activeOrderExtra
        : initialActiveOrderExtra,
    activeFollowup: useServerThread
      ? initialActiveFollowup
      : keepLocal
        ? prev.activeFollowup
        : initialActiveFollowup,
    activeFollowups: useServerThread ? followupsFallback : keepLocal ? prev.activeFollowups : followupsFallback,
    crmById: initialCrmById,
    ordersForId: useServerThread ? initialActiveId : keepLocal ? prev.ordersForId : initialActiveId,
  };
}
