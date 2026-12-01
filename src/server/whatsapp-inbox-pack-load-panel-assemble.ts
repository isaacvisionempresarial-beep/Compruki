import type { InboxPressureFilter } from "@/server/whatsapp-inbox";
import type { InboxAssignee } from "@/server/whatsapp-inbox-pack-types";
import { inboxPanelFilterBadges } from "@/server/whatsapp-inbox-pack-load-panel-empty";
import { fetchInboxPanelBundle } from "@/server/whatsapp-inbox-pack-load-panel-assemble-fetch";

export async function assembleInboxPanelData(input: {
  tenantId: string;
  actorUserId: string;
  roleLabel: string;
  preferredId: string | null;
  pressureFilter: InboxPressureFilter | null;
  bootError: string | null;
}) {
  const [data, members, templates, businessPhoneLabel, waPressure, unreadChats, crmOps, quickReplies] =
    await fetchInboxPanelBundle(input);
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
