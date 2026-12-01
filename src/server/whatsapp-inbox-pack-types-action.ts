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
