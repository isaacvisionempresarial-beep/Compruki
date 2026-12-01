import { countOpenFollowupOps } from "@/server/followups";
import { countInboxOpsPressure, probeInboxTables } from "@/server/whatsapp-inbox";
import type { OpsSnapshot } from "@/server/ops-snapshot-types";

export type { NavInboxAttention, OpsSnapshot } from "@/server/ops-snapshot-types";
export { pickNavInboxAttention } from "@/server/ops-snapshot-nav";

export async function getOpsSnapshot(tenantId: string, actorUserId: string): Promise<OpsSnapshot> {
  const inboxReady = await probeInboxTables();

  const [wa, crm] = await Promise.all([
    inboxReady
      ? countInboxOpsPressure(tenantId, actorUserId).catch(() => ({
          unread: 0,
          openChats: 0,
          freeChats: 0,
          myChats: 0,
          awaitingReply: 0,
          urgentWindow: 0,
          needsTemplate: 0,
          botQueue: 0,
        }))
      : Promise.resolve({
          unread: 0,
          openChats: 0,
          freeChats: 0,
          myChats: 0,
          awaitingReply: 0,
          urgentWindow: 0,
          needsTemplate: 0,
          botQueue: 0,
        }),
    countOpenFollowupOps(actorUserId).catch(() => ({
      open: 0,
      overdue: 0,
      today: 0,
      high: 0,
      mine: 0,
    })),
  ]);

  return {
    inboxReady,
    unread: wa.unread,
    openChats: wa.openChats,
    freeChats: wa.freeChats,
    myChats: wa.myChats,
    awaitingReply: wa.awaitingReply,
    urgentWindow: wa.urgentWindow,
    needsTemplate: wa.needsTemplate,
    botQueue: wa.botQueue,
    openFollowups: crm.open,
    overdueFollowups: crm.overdue,
    todayFollowups: crm.today,
    highFollowups: crm.high,
    myFollowups: crm.mine,
  };
}
