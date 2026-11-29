import { listOpenFollowups } from "@/server/followups";
import { countInboxOpsPressure, probeInboxTables } from "@/server/whatsapp-inbox";

export type OpsSnapshot = {
  inboxReady: boolean;
  unread: number;
  openChats: number;
  freeChats: number;
  myChats: number;
  awaitingReply: number;
  urgentWindow: number;
  needsTemplate: number;
  openFollowups: number;
  overdueFollowups: number;
  todayFollowups: number;
  highFollowups: number;
  myFollowups: number;
};

export async function getOpsSnapshot(tenantId: string, actorUserId: string): Promise<OpsSnapshot> {
  const today = new Date().toISOString().slice(0, 10);
  const inboxReady = await probeInboxTables();

  const [wa, followups] = await Promise.all([
    inboxReady
      ? countInboxOpsPressure(tenantId, actorUserId).catch(() => ({
          unread: 0,
          openChats: 0,
          freeChats: 0,
          myChats: 0,
          awaitingReply: 0,
          urgentWindow: 0,
          needsTemplate: 0,
        }))
      : Promise.resolve({
          unread: 0,
          openChats: 0,
          freeChats: 0,
          myChats: 0,
          awaitingReply: 0,
          urgentWindow: 0,
          needsTemplate: 0,
        }),
    listOpenFollowups(400).catch(() => []),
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
    openFollowups: followups.length,
    overdueFollowups: followups.filter((task) => task.dueAt && task.dueAt.slice(0, 10) < today).length,
    todayFollowups: followups.filter((task) => task.dueAt && task.dueAt.slice(0, 10) === today).length,
    highFollowups: followups.filter((task) => task.priority === "high").length,
    myFollowups: followups.filter((task) => task.assignedTo === actorUserId).length,
  };
}
