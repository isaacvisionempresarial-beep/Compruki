import type { InboxConversation } from "@/server/whatsapp-inbox";

export type NavQueues = {
  awaitingQueue: InboxConversation[]; urgentQueue: InboxConversation[]; templateQueue: InboxConversation[]; crmQueue: InboxConversation[];
  overdueQueue: InboxConversation[]; crmHighQueue: InboxConversation[]; crmMineQueue: InboxConversation[]; crmTodayQueue: InboxConversation[];
};
