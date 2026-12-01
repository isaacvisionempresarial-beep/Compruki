import type { PhoneFollowupChip, PhoneOrderChip } from "@/lib/crm-contacts";
import type { InboxConversation, InboxMessage } from "@/server/whatsapp-inbox-core";
import {
  emptyFilterBadges,
  type InboxAssignee,
  type InboxFilterBadgeCounts,
  type InboxTemplateOption,
} from "@/server/whatsapp-inbox-pack-types";
import { listTenantQuickReplies } from "@/server/tenant-quick-replies";

type QuickReplyRow = Awaited<ReturnType<typeof listTenantQuickReplies>>;

export function inboxPanelDataWithoutAccess() {
  return {
    canManage: false,
    tableReady: false,
    conversations: [] as InboxConversation[],
    activeId: null as string | null,
    messages: [] as InboxMessage[],
    assignees: [] as InboxAssignee[],
    templates: [] as InboxTemplateOption[],
    actorUserId: "",
    roleLabel: "",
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

export function inboxPanelDataTableMissing(input: {
  actorUserId: string;
  roleLabel: string;
}) {
  return {
    canManage: true,
    tableReady: false,
    conversations: [] as InboxConversation[],
    activeId: null as string | null,
    messages: [] as InboxMessage[],
    assignees: [] as InboxAssignee[],
    templates: [] as InboxTemplateOption[],
    actorUserId: input.actorUserId,
    roleLabel: input.roleLabel,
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

export function inboxPanelFilterBadges(input: {
  waPressure: {
    myChats: number;
    freeChats: number;
    awaitingReply: number;
    urgentWindow: number;
    needsTemplate: number;
    botQueue: number;
  } | null;
  unreadChats: number;
  crmOps: { open: number; overdue: number; high: number; mine: number; today: number } | null;
}): InboxFilterBadgeCounts {
  return {
    mine: input.waPressure?.myChats ?? 0,
    unassigned: input.waPressure?.freeChats ?? 0,
    unread: input.unreadChats,
    awaiting: input.waPressure?.awaitingReply ?? 0,
    urgent: input.waPressure?.urgentWindow ?? 0,
    template: input.waPressure?.needsTemplate ?? 0,
    bot: input.waPressure?.botQueue ?? 0,
    crm: input.crmOps?.open ?? 0,
    overdue: input.crmOps?.overdue ?? 0,
    crmhigh: input.crmOps?.high ?? 0,
    crmmine: input.crmOps?.mine ?? 0,
    crmtoday: input.crmOps?.today ?? 0,
  };
}