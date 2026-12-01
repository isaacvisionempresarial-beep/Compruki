import type { InboxBundle } from "@/lib/inbox-shared";
import type { MergeInboxBundleReconcileInput } from "@/components/panel/use-inbox-bundle-reconcile-merge-props";

export function mergeInboxBundleReconcile(
  prev: InboxBundle,
  input: MergeInboxBundleReconcileInput,
): InboxBundle {
  const {
    initialConversations,
    initialMessages,
    initialActiveId,
    initialActiveOrders,
    initialActiveOrderExtra,
    initialActiveFollowup,
    initialActiveFollowups,
    initialCrmById,
  } = input;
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