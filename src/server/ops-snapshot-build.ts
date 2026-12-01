import type { OpsSnapshot } from "@/server/ops-snapshot-types";

export const emptyInboxPressure = {
  unread: 0,
  openChats: 0,
  freeChats: 0,
  myChats: 0,
  awaitingReply: 0,
  urgentWindow: 0,
  needsTemplate: 0,
  botQueue: 0,
};

export const emptyCrmPressure = {
  open: 0,
  overdue: 0,
  today: 0,
  high: 0,
  mine: 0,
};

export function buildOpsSnapshot(
  inboxReady: boolean,
  wa: typeof emptyInboxPressure,
  crm: typeof emptyCrmPressure,
): OpsSnapshot {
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
