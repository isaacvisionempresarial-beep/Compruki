import type { InboxBundle } from "@/lib/inbox-shared";
import type { MergeInboxBundleReconcileInput } from "@/components/panel/use-inbox-bundle-reconcile-merge-props";

export function mergeInboxBundleReconcile(prev: InboxBundle, input: MergeInboxBundleReconcileInput): InboxBundle {
  const { initialConversations, initialMessages, initialActiveId, initialActiveOrders, initialActiveOrderExtra, initialActiveFollowup, initialActiveFollowups, initialCrmById } = input;
  const nextActive = prev.activeId || initialActiveId;
  const serverHasActive = Boolean(nextActive) && (nextActive === initialActiveId || initialConversations.some((item) => item.id === nextActive));
  const useServerThread = Boolean(serverHasActive && nextActive === initialActiveId);
  const keepLocal = !useServerThread && prev.activeId === nextActive;
  const followupsFallback = initialActiveFollowups.length > 0 ? initialActiveFollowups : initialActiveFollowup ? [initialActiveFollowup] : [];
  return {
    conversations: initialConversations, activeId: nextActive, crmById: initialCrmById,
    messages: keepLocal ? prev.messages : initialMessages, activeOrders: keepLocal ? prev.activeOrders : initialActiveOrders,
    activeOrderExtra: keepLocal ? prev.activeOrderExtra : initialActiveOrderExtra, activeFollowup: keepLocal ? prev.activeFollowup : initialActiveFollowup,
    activeFollowups: keepLocal ? prev.activeFollowups : followupsFallback, ordersForId: keepLocal ? prev.ordersForId : initialActiveId,
  };
}
