import { getOpsSnapshot, pickNavInboxAttention } from "@/server/ops-snapshot";

/** Avisos del menú del panel: atención del Inbox y seguimientos vencidos. */
export async function loadPanelNav(tenantId: string, userId: string, canWa: boolean) {
  const ops = await getOpsSnapshot(tenantId, userId).catch(() => null);
  const crmOverdue = ops?.overdueFollowups ?? 0;
  const navInbox = pickNavInboxAttention(
    {
      unread: canWa ? ops?.unread ?? 0 : 0,
      awaitingReply: canWa ? ops?.awaitingReply ?? 0 : 0,
      overdueFollowups: crmOverdue,
    },
    canWa,
  );
  return { crmOverdue, navInbox };
}
