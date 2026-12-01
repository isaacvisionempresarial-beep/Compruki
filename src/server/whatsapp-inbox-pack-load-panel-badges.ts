import type { InboxFilterBadgeCounts } from "@/server/whatsapp-inbox-pack-types";

export function inboxPanelFilterBadges(input: {
  waPressure: {
    myChats: number;
    freeChats: number;
    awaitingReply: number;
    urgentWindow: number;
    needsTemplate: number;
    botQueue: number;
  } | null;
  unreadChats: number;
  crmOps: { open: number; overdue: number; high: number; mine: number; today: number } | null;
}): InboxFilterBadgeCounts {
  return {
    mine: input.waPressure?.myChats ?? 0,
    unassigned: input.waPressure?.freeChats ?? 0,
    unread: input.unreadChats,
    awaiting: input.waPressure?.awaitingReply ?? 0,
    urgent: input.waPressure?.urgentWindow ?? 0,
    template: input.waPressure?.needsTemplate ?? 0,
    bot: input.waPressure?.botQueue ?? 0,
    crm: input.crmOps?.open ?? 0,
    overdue: input.crmOps?.overdue ?? 0,
    crmhigh: input.crmOps?.high ?? 0,
    crmmine: input.crmOps?.mine ?? 0,
    crmtoday: input.crmOps?.today ?? 0,
  };
}
