/** Tipos y helpers del Inbox (sin UI). */
import {
  type PhoneFollowupChip,
} from "@/lib/crm-contacts";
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

export function isCrmNavFilter(filter: InboxFilterId) {
  return (
    filter === "crm" ||
    filter === "overdue" ||
    filter === "crmhigh" ||
    filter === "crmmine" ||
    filter === "crmtoday"
  );
}

/** Filtros que pack() hidrata desde DB; al cambiarlos hay que remount con ?f=. */
export function isPressureFilter(filter: InboxFilterId) {
  return (
    filter === "mine" ||
    filter === "unassigned" ||
    filter === "unread" ||
    filter === "awaiting" ||
    filter === "urgent" ||
    filter === "template" ||
    filter === "bot"
  );
}

export function sortConversationsByCrm(
  rows: InboxConversation[],
  crmById: Record<string, PhoneFollowupChip>,
) {
  return [...rows]
    .filter((item) => Boolean(crmById[item.id]))
    .sort((a, b) => {
      const left = crmById[a.id];
      const right = crmById[b.id];
      if (Boolean(left?.overdue) !== Boolean(right?.overdue)) return left?.overdue ? -1 : 1;
      if (Boolean(left?.high) !== Boolean(right?.high)) return left?.high ? -1 : 1;
      const leftDue = left?.dueLabel || "";
      const rightDue = right?.dueLabel || "";
      if (leftDue !== rightDue) return leftDue.localeCompare(rightDue);
      return (a.lastMessageAt || "").localeCompare(b.lastMessageAt || "");
    });
}

export const inboxCtrl =
  "h-7 rounded-[6px] border border-line bg-canvas px-1.5 text-[11px] text-ink outline-none focus:border-ink";
export const inboxBtn =
  "inline-flex h-7 shrink-0 items-center justify-center rounded-[6px] border border-line bg-card px-2 text-[11px] font-semibold text-ink hover:bg-subtle disabled:opacity-50";
export const inboxBtnDark =
  "inline-flex h-7 shrink-0 items-center justify-center rounded-[6px] bg-ink px-2 text-[11px] font-semibold text-canvas disabled:opacity-50";
export const inboxBtnIconDark =
  "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px] bg-ink text-[12px] font-bold text-canvas disabled:opacity-50";

/** Quién envió un mensaje saliente (bot AG-11 vs asesor humano). */
export function outboundAuthor(createdBy: string): { kind: "bot" | "human" | "team"; label: string } {
  const raw = createdBy.trim();
  if (!raw) return { kind: "team", label: "Equipo" };
  if (/^bot\b/i.test(raw) || raw === "Bot Compruki") return { kind: "bot", label: "Bot" };
  const short = raw.includes("@") ? raw.split("@")[0]! : raw.split(/\s+/).filter(Boolean)[0]!;
  return { kind: "human", label: (short || raw).slice(0, 20) };
}
