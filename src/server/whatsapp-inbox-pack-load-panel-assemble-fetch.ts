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
import { pack } from "@/server/whatsapp-inbox-pack-core";
import { loadApprovedTemplates } from "@/server/whatsapp-inbox-pack-load-templates";

export async function fetchInboxPanelBundle(input: {
  tenantId: string;
  actorUserId: string;
  preferredId: string | null;
  pressureFilter: InboxPressureFilter | null;
}) {
  await ensureQuickReplySeeds(input.tenantId).catch(() => 0);
  const { resolveBusinessPhoneLabel } = await import("@/server/whatsapp/connection");
  return Promise.all([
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
}
