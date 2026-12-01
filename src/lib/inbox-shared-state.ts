/** Tipos y estado base del Inbox (sin UI). */
import { type PhoneFollowupChip } from "@/lib/crm-contacts";
import type { InboxActionState } from "@/server/whatsapp-inbox-actions";
import {
  inboxEmptyState,
  type InboxBundle,
} from "@/lib/inbox-shared-state-types";

export {
  inboxEmptyState,
  type InboxBundle,
  type InboxFilterId,
  type InboxStageFilter,
} from "@/lib/inbox-shared-state-types";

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

export function contextAfterSwitch(prev: InboxBundle, conversationId: string) {
  if (prev.activeId === conversationId) {
    return {
      activeOrders: prev.activeOrders,
      activeOrderExtra: prev.activeOrderExtra,
      activeFollowup: prev.activeFollowup,
      activeFollowups: prev.activeFollowups,
      ordersForId: prev.ordersForId,
    };
  }
  return {
    activeOrders: [] as import("@/lib/crm-contacts").PhoneOrderChip[],
    activeOrderExtra: 0,
    activeFollowup: null as PhoneFollowupChip | null,
    activeFollowups: [] as PhoneFollowupChip[],
    ordersForId: null as string | null,
  };
}
