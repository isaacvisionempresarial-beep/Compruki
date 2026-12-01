import { emptyPanelLists } from "@/server/whatsapp-inbox-pack-load-panel-lists";

export { inboxPanelFilterBadges } from "@/server/whatsapp-inbox-pack-load-panel-badges";

export function inboxPanelDataWithoutAccess() {
  return { canManage: false, tableReady: false, actorUserId: "", roleLabel: "", ...emptyPanelLists() };
}

export function inboxPanelDataTableMissing(input: { actorUserId: string; roleLabel: string }) {
  return { canManage: true, tableReady: false, actorUserId: input.actorUserId, roleLabel: input.roleLabel, ...emptyPanelLists() };
}
