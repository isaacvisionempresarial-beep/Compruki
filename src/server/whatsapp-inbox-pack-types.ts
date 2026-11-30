import type { InboxConversation, InboxMessage } from "@/server/whatsapp-inbox-core";
import type { PhoneFollowupChip, PhoneOrderChip } from "@/lib/crm-contacts";

export type InboxAssignee = {
  userId: string;
  name: string;
  email: string;
};

export type InboxTemplateOption = {
  name: string;
  language: string;
  status: string;
  category: string;
  body: string;
};

/** Badges de filtros Inbox con verdad de servidor (home / deep-link). */
export type InboxFilterBadgeCounts = {
  mine: number;
  unassigned: number;
  unread: number;
  awaiting: number;
  urgent: number;
  template: number;
  bot: number;
  crm: number;
  overdue: number;
  crmhigh: number;
  crmmine: number;
  crmtoday: number;
};

export const PRESSURE_FILTERS = new Set<string>([
  "mine",
  "unassigned",
  "unread",
  "awaiting",
  "urgent",
  "template",
  "bot",
]);

export function emptyFilterBadges(): InboxFilterBadgeCounts {
  return {
    mine: 0,
    unassigned: 0,
    unread: 0,
    awaiting: 0,
    urgent: 0,
    template: 0,
    bot: 0,
    crm: 0,
    overdue: 0,
    crmhigh: 0,
    crmmine: 0,
    crmtoday: 0,
  };
}

export type InboxActionState = {
  error: string | null;
  ok: string | null;
  draft: string | null;
  conversations: InboxConversation[];
  activeId: string | null;
  messages: InboxMessage[];
  activeOrders: PhoneOrderChip[];
  activeOrderExtra: number;
  activeFollowup: PhoneFollowupChip | null;
  /** Abiertos del celular activo (urgentes primero) para ciclar en la franja. */
  activeFollowups: PhoneFollowupChip[];
  /** Seguimiento CRM abierto por id de conversación (triage en lista). */
  crmById: Record<string, PhoneFollowupChip>;
};

export function emptyInboxAction(error: string): InboxActionState {
  return {
    error,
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
}