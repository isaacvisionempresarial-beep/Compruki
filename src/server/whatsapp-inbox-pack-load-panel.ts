"use server";

import {
  ensureQuickReplySeeds,
  listTenantQuickReplies,
} from "@/server/tenant-quick-replies";
import { countOpenFollowupOps } from "@/server/followups";
import {
  countInboxOpsPressure,
  countInboxUnreadConversations,
  openConversationByPhone,
  probeInboxTables,
  type InboxPressureFilter,
} from "@/server/whatsapp-inbox";
import { listTeamMembers } from "@/server/team";
import type { InboxConversation, InboxMessage } from "@/server/whatsapp-inbox-core";
import type { PhoneFollowupChip, PhoneOrderChip } from "@/lib/crm-contacts";
import {
  emptyFilterBadges,
  PRESSURE_FILTERS,
  type InboxAssignee,
  type InboxFilterBadgeCounts,
  type InboxTemplateOption,
} from "@/server/whatsapp-inbox-pack-types";
import { pack, requireWhatsAppAccess } from "@/server/whatsapp-inbox-pack-core";
import { loadApprovedTemplates } from "@/server/whatsapp-inbox-pack-load-templates";

export async function loadInboxPanelData(opts?: {
  activeId?: string | null;
  phone?: string | null;
  contactName?: string | null;
  filter?: string | null;
}) {
  const access = await requireWhatsAppAccess();
  if (!access) {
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
      quickReplies: [] as Awaited<ReturnType<typeof listTenantQuickReplies>>,
    };
  }
  const tableReady = await probeInboxTables();
  if (!tableReady) {
    return {
      canManage: true,
      tableReady: false,
      conversations: [],
      activeId: null,
      messages: [],
      assignees: [],
      templates: [],
      actorUserId: access.user.id,
      roleLabel: access.roleLabel,
      businessPhoneLabel: "",
      bootError: null,
      activeOrders: [],
      activeOrderExtra: 0,
      activeFollowup: null,
      activeFollowups: [],
      crmById: {},
      filterBadges: emptyFilterBadges(),
      quickReplies: [],
    };
  }

  let bootError: string | null = null;
  let preferredId = opts?.activeId ?? null;
  const phoneRaw = opts?.phone?.trim() || "";
  if (phoneRaw) {
    try {
      const opened = await openConversationByPhone(
        access.tenantId,
        phoneRaw,
        opts?.contactName?.trim() || "",
      );
      preferredId = opened.id;
    } catch (error) {
      bootError = error instanceof Error ? error.message : "No se pudo abrir el chat.";
    }
  }

  const filterRaw = (opts?.filter ?? "").trim().toLowerCase();
  const pressureFilter = PRESSURE_FILTERS.has(filterRaw)
    ? (filterRaw as InboxPressureFilter)
    : null;

  const { resolveBusinessPhoneLabel } = await import("@/server/whatsapp/connection");
  await ensureQuickReplySeeds(access.tenantId).catch(() => 0);
  const [data, members, templates, businessPhoneLabel, waPressure, unreadChats, crmOps, quickReplies] =
    await Promise.all([
      pack(access.tenantId, preferredId, {
        pressureFilter,
        actorUserId: access.user.id,
      }),
      listTeamMembers(access.tenantId).catch(() => []),
      loadApprovedTemplates(),
      resolveBusinessPhoneLabel(access.tenantId).catch(() => ""),
      countInboxOpsPressure(access.tenantId, access.user.id).catch(() => null),
      countInboxUnreadConversations(access.tenantId).catch(() => 0),
      countOpenFollowupOps(access.user.id).catch(() => null),
      listTenantQuickReplies(access.tenantId).catch(() => []),
    ]);
  const assignees: InboxAssignee[] = members.map((member) => ({
    userId: member.userId,
    name: member.name,
    email: member.email,
  }));
  const filterBadges: InboxFilterBadgeCounts = {
    mine: waPressure?.myChats ?? 0,
    unassigned: waPressure?.freeChats ?? 0,
    unread: unreadChats,
    awaiting: waPressure?.awaitingReply ?? 0,
    urgent: waPressure?.urgentWindow ?? 0,
    template: waPressure?.needsTemplate ?? 0,
    bot: waPressure?.botQueue ?? 0,
    crm: crmOps?.open ?? 0,
    overdue: crmOps?.overdue ?? 0,
    crmhigh: crmOps?.high ?? 0,
    crmmine: crmOps?.mine ?? 0,
    crmtoday: crmOps?.today ?? 0,
  };
  return {
    canManage: true,
    tableReady: true,
    roleLabel: access.roleLabel,
    actorUserId: access.user.id,
    assignees,
    templates,
    businessPhoneLabel,
    bootError,
    filterBadges,
    quickReplies,
    ...data,
  };
}