/** Tipos y estado base del Inbox (sin UI). */
import { type PhoneFollowupChip } from "@/lib/crm-contacts";
import type { FollowupStageId } from "@/lib/crm-pipeline";
import type { InboxConversation, InboxMessage } from "@/server/whatsapp-inbox";
import type { InboxActionState } from "@/server/whatsapp-inbox-actions";

export const inboxEmptyState: InboxActionState = {
  error: null,
  ok: null,
  draft: null,
  conversations: [],
  activeId: null,
  messages: [],
  activeOrders: [],
  activeOrderExtra: 0,
  activeFollowup: null,
  activeFollowups: [],
  crmById: {},
};

export type InboxBundle = {
  conversations: InboxConversation[];
  activeId: string | null;
  messages: InboxMessage[];
  activeOrders: import("@/lib/crm-contacts").PhoneOrderChip[];
  activeOrderExtra: number;
  activeFollowup: PhoneFollowupChip | null;
  activeFollowups: PhoneFollowupChip[];
  crmById: Record<string, PhoneFollowupChip>;
  ordersForId: string | null;
};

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

export type InboxFilterId =
  | "all"
  | "mine"
  | "unassigned"
  | "unread"
  | "awaiting"
  | "urgent"
  | "template"
  | "bot"
  | "crm"
  | "overdue"
  | "crmhigh"
  | "crmmine"
  | "crmtoday";

export type InboxStageFilter = "all" | FollowupStageId;