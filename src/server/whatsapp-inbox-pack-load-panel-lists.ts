import type { PhoneFollowupChip, PhoneOrderChip } from "@/lib/crm-contacts";
import type { InboxConversation, InboxMessage } from "@/server/whatsapp-inbox-core";
import { emptyFilterBadges, type InboxAssignee, type InboxTemplateOption } from "@/server/whatsapp-inbox-pack-types";
import type { listTenantQuickReplies } from "@/server/tenant-quick-replies";

type QuickReplyRow = Awaited<ReturnType<typeof listTenantQuickReplies>>;

export function emptyPanelLists() {
  return {
    conversations: [] as InboxConversation[], activeId: null as string | null,
    messages: [] as InboxMessage[], assignees: [] as InboxAssignee[],
    templates: [] as InboxTemplateOption[], businessPhoneLabel: "",
    bootError: null as string | null, activeOrders: [] as PhoneOrderChip[], activeOrderExtra: 0,
    activeFollowup: null as PhoneFollowupChip | null, activeFollowups: [] as PhoneFollowupChip[],
    crmById: {} as Record<string, PhoneFollowupChip>, filterBadges: emptyFilterBadges(), quickReplies: [] as QuickReplyRow,
  };
}
