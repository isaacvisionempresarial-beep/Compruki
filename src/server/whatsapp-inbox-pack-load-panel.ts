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
import {
  PRESSURE_FILTERS,
  type InboxAssignee,
} from "@/server/whatsapp-inbox-pack-types";
import { pack, requireWhatsAppAccess } from "@/server/whatsapp-inbox-pack-core";
import { loadApprovedTemplates } from "@/server/whatsapp-inbox-pack-load-templates";
import {
  inboxPanelDataTableMissing,
  inboxPanelDataWithoutAccess,
  inboxPanelFilterBadges,
} from "@/server/whatsapp-inbox-pack-load-panel-empty";

export async function loadInboxPanelData(opts?: {
  activeId?: string | null;
  phone?: string | null;
  contactName?: string | null;
  filter?: string | null;
}) {
  const access = await requireWhatsAppAccess();
  if (!access) return inboxPanelDataWithoutAccess();
  const tableReady = await probeInboxTables();
  if (!tableReady) {
    return inboxPanelDataTableMissing({
      actorUserId: access.user.id,
      roleLabel: access.roleLabel,
    });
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
  const filterBadges = inboxPanelFilterBadges({ waPressure, unreadChats, crmOps });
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