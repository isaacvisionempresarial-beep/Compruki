/** Tipos y estado base del Inbox (sin UI). */
import type { InboxActionState } from "@/server/whatsapp-inbox-actions";
import { inboxEmptyState, type InboxBundle } from "@/lib/inbox-shared-state-types";

export { inboxEmptyState, type InboxBundle, type InboxFilterId, type InboxStageFilter } from "@/lib/inbox-shared-state-types";
export { contextAfterSwitch } from "@/lib/inbox-shared-state-context";

export function bundleFromAction(prev: InboxBundle, state: InboxActionState, mode: "always" | "keep"): InboxBundle {
  const useThread = mode === "always" || Boolean(state.activeId);
  const useList = state.conversations.length > 0;
  return {
    conversations: useList ? state.conversations : prev.conversations,
    activeId: mode === "always" ? state.activeId : state.activeId || prev.activeId,
    messages: useThread ? state.messages : prev.messages,
    activeOrders: useThread ? state.activeOrders : prev.activeOrders,
    activeOrderExtra: useThread ? state.activeOrderExtra : prev.activeOrderExtra,
    activeFollowup: useThread ? state.activeFollowup : prev.activeFollowup,
    activeFollowups: useThread ? state.activeFollowups : prev.activeFollowups,
    crmById: useList ? state.crmById : prev.crmById,
    ordersForId: useThread ? state.activeId : prev.ordersForId,
  };
}
