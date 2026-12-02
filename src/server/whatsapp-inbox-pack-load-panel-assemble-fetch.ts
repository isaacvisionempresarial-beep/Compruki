import { ensureQuickReplySeeds, listTenantQuickReplies } from "@/server/tenant-quick-replies";
import type { InboxPressureFilter } from "@/server/whatsapp-inbox";
import { listTeamMembers } from "@/server/team";
import { pack } from "@/server/whatsapp-inbox-pack-core";
import { businessPhoneLabel, inboxCountPromises } from "@/server/whatsapp-inbox-pack-load-panel-assemble-counts";
import { loadApprovedTemplates } from "@/server/whatsapp-inbox-pack-load-templates";
export async function fetchInboxPanelBundle(input: { tenantId: string; actorUserId: string; preferredId: string | null; pressureFilter: InboxPressureFilter | null }) {
  await ensureQuickReplySeeds(input.tenantId).catch(() => 0);
  return Promise.all([
    pack(input.tenantId, input.preferredId, { pressureFilter: input.pressureFilter, actorUserId: input.actorUserId }),
    listTeamMembers(input.tenantId).catch(() => []), loadApprovedTemplates(), businessPhoneLabel(input.tenantId),
    ...inboxCountPromises(input.tenantId, input.actorUserId), listTenantQuickReplies(input.tenantId).catch(() => []),
  ]);
}
