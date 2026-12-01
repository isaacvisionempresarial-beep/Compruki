import type { PhoneFollowupChip, PhoneOrderChip } from "@/lib/crm-contacts";
import type { InboxConversation, InboxMessage } from "@/server/whatsapp-inbox-core";
import {
  emptyFilterBadges,
  type InboxAssignee,
  type InboxTemplateOption,
} from "@/server/whatsapp-inbox-pack-types";
import { listTenantQuickReplies } from "@/server/tenant-quick-replies";

export { inboxPanelFilterBadges } from "@/server/whatsapp-inbox-pack-load-panel-badges";

type QuickReplyRow = Awaited<ReturnType<typeof listTenantQuickReplies>>;

function emptyPanelLists() {
  return {
    conversations: [] as InboxConversation[],
    activeId: null as string | null,
    messages: [] as InboxMessage[],
    assignees: [] as InboxAssignee[],
    templates: [] as InboxTemplateOption[],
    businessPhoneLabel: "",
    bootError: null as string | null,
    activeOrders: [] as PhoneOrderChip[],
    activeOrderExtra: 0,
    activeFollowup: null as PhoneFollowupChip | null,
    activeFollowups: [] as PhoneFollowupChip[],
    crmById: {} as Record<string, PhoneFollowupChip>,
    filterBadges: emptyFilterBadges(),
    quickReplies: [] as QuickReplyRow,
  };
}

export function inboxPanelDataWithoutAccess() {
  return {
    canManage: false,
    tableReady: false,
    actorUserId: "",
    roleLabel: "",
    ...emptyPanelLists(),
  };
}

export function inboxPanelDataTableMissing(input: {
  actorUserId: string;
  roleLabel: string;
}) {
  return {
    canManage: true,
    tableReady: false,
    actorUserId: input.actorUserId,
    roleLabel: input.roleLabel,
    ...emptyPanelLists(),
  };
}
