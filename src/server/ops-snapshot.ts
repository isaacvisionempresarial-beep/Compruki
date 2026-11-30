import { countOpenFollowupOps } from "@/server/followups";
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
  botQueue: number;
  openFollowups: number;
  overdueFollowups: number;
  todayFollowups: number;
  highFollowups: number;
  myFollowups: number;
};

export type NavInboxAttention = {
  badge: number;
  href: string;
};

/** Misma prioridad que las tarjetas del home: sin leer → por responder → CRM vencidos. */
export function pickNavInboxAttention(
  ops: Pick<OpsSnapshot, "unread" | "awaitingReply" | "overdueFollowups">,
  canOpenInbox: boolean,
): NavInboxAttention {
  if (!canOpenInbox) {
    return { badge: 0, href: "/panel/whatsapp" };
  }
  if (ops.unread > 0) {
    return { badge: ops.unread, href: "/panel/inbox?f=unread" };
  }
  if (ops.awaitingReply > 0) {
    return { badge: ops.awaitingReply, href: "/panel/inbox?f=awaiting" };
  }
  if (ops.overdueFollowups > 0) {
    return { badge: ops.overdueFollowups, href: "/panel/inbox?f=overdue" };
  }
  return { badge: 0, href: "/panel/inbox" };
}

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
