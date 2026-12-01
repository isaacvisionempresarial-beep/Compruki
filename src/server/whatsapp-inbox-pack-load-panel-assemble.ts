import {
  ensureQuickReplySeeds,
  listTenantQuickReplies,
} from "@/server/tenant-quick-replies";
import { countOpenFollowupOps } from "@/server/followups";
import {
  countInboxOpsPressure,
  countInboxUnreadConversations,
  type InboxPressureFilter,
} from "@/server/whatsapp-inbox";
import { listTeamMembers } from "@/server/team";
import type { InboxAssignee } from "@/server/whatsapp-inbox-pack-types";
import { pack } from "@/server/whatsapp-inbox-pack-core";
import { loadApprovedTemplates } from "@/server/whatsapp-inbox-pack-load-templates";
import { inboxPanelFilterBadges } from "@/server/whatsapp-inbox-pack-load-panel-empty";

export async function assembleInboxPanelData(input: {
  tenantId: string;
  actorUserId: string;
  roleLabel: string;
  preferredId: string | null;
  pressureFilter: InboxPressureFilter | null;
  bootError: string | null;
}) {
  await ensureQuickReplySeeds(input.tenantId).catch(() => 0);
  const { resolveBusinessPhoneLabel } = await import("@/server/whatsapp/connection");
  const [data, members, templates, businessPhoneLabel, waPressure, unreadChats, crmOps, quickReplies] =
    await Promise.all([
      pack(input.tenantId, input.preferredId, {
        pressureFilter: input.pressureFilter,
        actorUserId: input.actorUserId,
      }),
      listTeamMembers(input.tenantId).catch(() => []),
      loadApprovedTemplates(),
      resolveBusinessPhoneLabel(input.tenantId).catch(() => ""),
      countInboxOpsPressure(input.tenantId, input.actorUserId).catch(() => null),
      countInboxUnreadConversations(input.tenantId).catch(() => 0),
      countOpenFollowupOps(input.actorUserId).catch(() => null),
      listTenantQuickReplies(input.tenantId).catch(() => []),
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
    roleLabel: input.roleLabel,
    actorUserId: input.actorUserId,
    assignees,
    templates,
    businessPhoneLabel,
    bootError: input.bootError,
    filterBadges,
    quickReplies,
    ...data,
  };
}
